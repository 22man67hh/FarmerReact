import { API_URL } from '@/Component/Config/api';
import React, { useCallback, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  BadgeCheck,
  IdCard,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Search,
  Sprout,
  UserRound,
  X
} from 'lucide-react';

const FetchFarm = () => {
  const [farmers, setFarmers] = useState([]);
  const [filteredFarmers, setFilteredFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const fetchFarmers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}/api/nearbyFarmers`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('jwt')}`
        }
      });
      if (!response.ok) {
        throw new Error('Failed to fetch farmers');
      }
      const data = await response.json();
      setFarmers(Array.isArray(data) ? data : []);
      setFilteredFarmers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFarmers();
  }, [fetchFarmers]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredFarmers(farmers);
    } else {
      const lowercasedSearch = searchTerm.toLowerCase();
      const filtered = farmers.filter(farmer => 
        (farmer.name && farmer.name.toLowerCase().includes(lowercasedSearch)) ||
        (farmer.displayname && farmer.displayname.toLowerCase().includes(lowercasedSearch)) ||
        (farmer.citizenno && farmer.citizenno.toString().includes(lowercasedSearch)) ||
        (farmer.location?.address && farmer.location.address.toLowerCase().includes(lowercasedSearch))
      );
      setFilteredFarmers(filtered);
    }
  }, [searchTerm, farmers]);

  const handleFarmerClick = (slug) => {
    navigate(`/farmerss/${slug}`); 
  };

  const getFarmImage = (farmer) => {
    const image = Array.isArray(farmer.images) ? farmer.images[0] : farmer.images;
    const displayImage = Array.isArray(farmer.displayImages) ? farmer.displayImages[0] : farmer.displayImages;
    return image || displayImage || 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80';
  };

  const productLabels = (farmer) => {
    if (!farmer?.productType?.length) return ['General farm'];
    return farmer.productType
      .toString()
      .split(',')
      .map((item) => item.trim().replace(/_/g, ' '))
      .filter(Boolean)
      .slice(0, 3);
  };

  const farmsWithProducts = farmers.filter((farmer) => farmer.productType?.length).length;
  const farmsWithVehicles = farmers.filter((farmer) => farmer.vehicles?.length).length;
  const nearbyCount = farmers.filter((farmer) => Number(farmer.distanceKm) <= 10).length;

  return (
    <section className="min-h-screen bg-[#f5f8f3] px-3 py-4 sm:px-5 lg:px-7">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">
          <div className="grid gap-6 bg-gradient-to-br from-emerald-800 via-green-700 to-lime-600 px-5 py-7 text-white sm:px-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-lime-100">Farmer network</p>
              <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">
                Find farms, products, vehicles, and local support.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-50 sm:text-base">
                Search nearby farmers by owner name, farm name, citizenship number, or address.
              </p>
            </div>

            <form className="rounded-xl border border-white/20 bg-white/95 p-3 shadow-lg" onSubmit={(event) => event.preventDefault()}>
              <label className="mb-2 block text-sm font-semibold text-gray-700" htmlFor="farmer-search">
                Search farmers
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  id="farmer-search"
                  type="text"
                  placeholder="Name, farm, ID, or address"
                  className="h-12 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-10 text-sm text-gray-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                    aria-label="Clear farmer search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="grid gap-3 border-b border-gray-100 bg-white p-4 sm:grid-cols-3">
            <DashboardStat icon={<UserRound size={20} />} label="Total farmers" value={farmers.length} />
            <DashboardStat icon={<Sprout size={20} />} label="Selling products" value={farmsWithProducts} />
            <DashboardStat icon={<BadgeCheck size={20} />} label="Within 10 km" value={nearbyCount || farmsWithVehicles} />
          </div>
        </div>

        <div className="mt-6">
          {loading && (
            <div className="grid min-h-72 place-items-center rounded-2xl border border-dashed border-emerald-200 bg-white">
              <div className="flex flex-col items-center text-center text-gray-600">
                <LoaderCircle className="mb-3 h-9 w-9 animate-spin text-emerald-600" />
                <p className="font-medium">Loading farmer dashboard...</p>
                <p className="mt-1 text-sm text-gray-500">Gathering nearby farms and available services.</p>
              </div>
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm">
              <AlertTriangle className="mx-auto mb-3 h-9 w-9 text-red-500" />
              <h2 className="text-lg font-semibold text-gray-900">Could not load farmers</h2>
              <p className="mt-1 text-sm text-gray-500">{error}</p>
              <button
                type="button"
                onClick={fetchFarmers}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <RefreshCw size={16} />
                Try again
              </button>
            </div>
          )}

          {!loading && !error && filteredFarmers.length === 0 && (
            <div className="rounded-2xl border border-dashed border-emerald-200 bg-white p-10 text-center">
              <Search className="mx-auto mb-3 h-9 w-9 text-emerald-600" />
              <h2 className="text-lg font-semibold text-gray-900">No farmers found</h2>
              <p className="mt-1 text-sm text-gray-500">Try a different name, farm, ID, or address.</p>
            </div>
          )}

          {!loading && !error && filteredFarmers.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredFarmers.map((farmer) => (
                <article
                  key={farmer.id}
                  onClick={() => handleFarmerClick(farmer.slug)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
                >
                  <div className="relative h-48 overflow-hidden bg-emerald-50">
                    <img
                      src={getFarmImage(farmer)}
                      alt={farmer.displayname || farmer.name || 'Farm'}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {farmer.distanceKm && (
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
                        {Number(farmer.distanceKm).toFixed(1)} km away
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="line-clamp-1 text-xl font-bold text-gray-950">
                          {farmer.displayname || 'Unnamed Farm'}
                        </h3>
                        <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                          <UserRound size={15} className="text-emerald-600" />
                          {farmer.name || 'Owner not provided'}
                        </p>
                      </div>
                      <span className="rounded-full bg-lime-100 px-2.5 py-1 text-xs font-semibold text-lime-800">
                        Active
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {productLabels(farmer).map((product) => (
                        <span key={product} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                          {product}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 space-y-3 border-t border-gray-100 pt-4 text-sm text-gray-600">
                      <p className="flex items-start gap-2">
                        <MapPin size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                        <span className="line-clamp-2">{farmer.location?.address || 'Address not available'}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <IdCard size={16} className="text-emerald-600" />
                        <span>Citizen No: {farmer.citizenno || 'Not provided'}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      className="mt-5 w-full rounded-lg bg-gray-950 px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-emerald-700"
                    >
                      View farm profile
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const DashboardStat = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
    <div className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
      {icon}
    </div>
    <div>
      <p className="text-2xl font-bold text-gray-950">{value}</p>
      <p className="text-sm font-medium text-gray-500">{label}</p>
    </div>
  </div>
);

export default FetchFarm;
