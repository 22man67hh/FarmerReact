import { Box, Typography } from '@mui/material';
import React from 'react';

const Services = () => {
  return (
    <div className='mt-2 space-x-2'>
      <h2 className='text-2xl font-bold ml-3 mr-2'>Our Services</h2>
      <div className='flex flex-wrap gap-5 ml-3  mr-2 col-lg-3 justify-center'>
      <Box
        sx={{
          width: 400,
          height: {xs: 'auto', md:180,sm:210},
         backgroundColor: 'rgba(0, 255, 0, 0.2)',
          padding: 2,
          border: "2px solid lightgreen",
          borderRadius: 2,
          marginTop: 2,
          marginBottom:2,
          display: 'flex',
          flexDirection:'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          textAlign:'left',
        boxShadow:5,
        
        }}
      >
       <Typography variant="h5" sx={{textDecoration:'underline',cursor:'pointer'}} gutterBottom>
          Booking Vehicles
        </Typography>
        <Typography variant="body1" sx={{
            font:'caption',
            lineHeight:1.5
        }}>
          FarmVerse provides a vehicle booking system that helps farmers transport goods easily.
          Farmers can book the vehicles like truck,tractor,thresor or etc.. to help them in agriculture.
        </Typography>
       
      </Box>
      <Box
        sx={{
          width: 400,
          height: {xs: 'auto', md:180,sm:210},
         backgroundColor: 'rgba(0, 255, 0, 0.2)',
          padding: 2,
          border: "2px solid lightgreen",
          borderRadius: 2,
          marginTop: 2,
          marginBottom:2,
          display: 'flex',
          flexDirection:'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          textAlign:'left',
        boxShadow:5,
        
        }}
      >
       <Typography variant="h5" sx={{textDecoration:'underline',cursor:'pointer'}} gutterBottom>
          Task Scheduling
        </Typography>
        <Typography variant="body1" sx={{
            font:'caption',
            lineHeight:1.5
        }}>
          FarmVerse provides a vehicle booking system that helps farmers transport goods easily.
          Farmers can book the vehicles like truck,tractor,thresor or etc.. to help them in agriculture.
        </Typography>
       
      </Box>
      <Box
        sx={{
          width: 400,
          height: {xs: 'auto', md:180,sm:210},
         backgroundColor: 'rgba(0, 255, 0, 0.2)',
          padding: 2,
          border: "2px solid lightgreen",
          borderRadius: 2,
          marginTop: 2,
          marginBottom:2,
          display: 'flex',
          flexDirection:'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          textAlign:'left',
        boxShadow:5,
        
        }}
      >
       <Typography variant="h5" sx={{textDecoration:'underline',cursor:'pointer'}} gutterBottom>
          E Mandi
        </Typography>
        <Typography variant="body1" sx={{
            font:'caption',
            lineHeight:1.5
        }}>
          FarmVerse provides a vehicle booking system that helps farmers transport goods easily.
          Farmers can book the vehicles like truck,tractor,thresor or etc.. to help them in agriculture.
        </Typography>
       
      </Box>
      <Box
        sx={{
          width: 400,
          height: {xs: 'auto', md:180,sm:210},
         backgroundColor: 'rgba(0, 255, 0, 0.2)',
          padding: 2,
          border: "2px solid lightgreen",
          borderRadius: 2,
          marginTop: 2,
          marginBottom:2,
          display: 'flex',
          flexDirection:'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          textAlign:'left',
        boxShadow:5,
        sm:{height:200}
        }}
      >
       <Typography variant="h5" sx={{textDecoration:'underline',cursor:'pointer'}} gutterBottom>
          Predict Cattle/plant diseases
        </Typography>
        <Typography variant="body1" sx={{
            font:'caption',
            lineHeight:1.5,
        }}>
          FarmVerse provides a vehicle booking system that helps farmers transport goods easily.
          Farmers can book the vehicles like truck,tractor,thresor or etc.. to help them in agriculture.
        </Typography>
       
      </Box>
      <Box
        sx={{
          width: 400,
          height: {xs: 'auto', md:180,sm:210},
         backgroundColor: 'rgba(0, 255, 0, 0.2)',
          padding: 2,
          border: "2px solid lightgreen",
          borderRadius: 2,
          marginTop: 2,
          marginBottom:2,
          display: 'flex',
          flexDirection:'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          textAlign:'left',
        boxShadow:5,
        
        }}
      >
       <Typography variant="h5" sx={{textDecoration:'underline',cursor:'pointer'}} gutterBottom>
          Predict Crops analyzing soil
        </Typography>
        <Typography variant="body1" sx={{
            font:'caption',
            lineHeight:1.5
        }}>
          FarmVerse provides a vehicle booking system that helps farmers transport goods easily.
          Farmers can book the vehicles like truck,tractor,thresor or etc.. to help them in agriculture.
        </Typography>
       
      </Box>
      <Box
        sx={{
          width: 400,
          height: {xs: 'auto', md:180,sm:210},
         backgroundColor: 'rgba(0, 255, 0, 0.2)',
          padding: 2,
          border: "2px solid lightgreen",
          borderRadius: 2,
          marginTop: 2,
          marginBottom:2,
          display: 'flex',
          flexDirection:'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          textAlign:'left',
        boxShadow:5,
        
        }}
      >
       <Typography variant="h5" sx={{textDecoration:'underline',cursor:'pointer'}} gutterBottom>
          Researchers Word
        </Typography>
        <Typography variant="body1" sx={{
            font:'caption',
            lineHeight:1.5
        }}>
          FarmVerse provides a vehicle booking system that helps farmers transport goods easily.
          Farmers can book the vehicles like truck,tractor,thresor or etc.. to help them in agriculture.
        </Typography>
       
      </Box>
      </div>
    </div>
  );
};

export default Services;
