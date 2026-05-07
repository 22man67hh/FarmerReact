import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { API_URL } from '../Config/api';
import axios from 'axios';
import { toast } from 'react-toastify';
import { format, isBefore, isToday, isTomorrow, isYesterday, parseISO } from 'date-fns';import { jwtDecode } from 'jwt-decode';

const ScheduleTask = () => {
  const [taskDate, setTaskDate] = useState(new Date());
  const [description, setDescription] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [farmer, setFarmer] = useState(null);

  useEffect(() => {
    const jwt = localStorage.getItem('jwt');
    if (jwt) {
      const decoded = jwtDecode(jwt);
      setFarmer(decoded);
      fetchTasks(decoded.id);
    }
  }, []);


  const formateTaskDate=(dateString)=>{
    const date=new Date(dateString);


  if (isToday(date)) {
      return 'Today';
    } else if (isTomorrow(date)) {
      return 'Tomorrow';
    } else if (isYesterday(date)) {
      return 'Yesterday';
    } else {
      return format(date, 'MMMM dd, yyyy');
    }
  };

  


  const fetchTasks = async (farmerId) => {
    try {
      setLoading(true);
            const jwt = localStorage.getItem('jwt');

      const response = await axios.get(`${API_URL}/api/add-task`, {
        params: { farmerId },headers:{
          Authorization:`Bearer ${jwt}`
        }
      });
      setTasks(response.data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async () => {
    if (!taskDate || !description) {
      toast.warning('Please fill all fields');
      return;
    }

    if (isBefore(taskDate, new Date())) {
      toast.error('Cannot schedule task for past dates');
      return;
    }

    try {
      setLoading(true);
      const jwt = localStorage.getItem('jwt');
      
      const response = await axios.post(`${API_URL}/api/add-task`, {
        taskDate: format(taskDate, 'yyyy-MM-dd'), // Match backend format
        description
      }, {
        headers: {
          'Authorization': `Bearer ${jwt}`
        }
      });

      toast.success('Task scheduled successfully!');
      setDescription('');
      setTaskDate(new Date());
      fetchTasks(farmer.id);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to schedule task';
      toast.error(errorMessage);
      console.error('Error scheduling task:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      setLoading(true);
      const jwt = localStorage.getItem('jwt');
      
      await axios.delete(`${API_URL}/api/tasks/${taskId}`, {
        headers: {
          'Authorization': `Bearer ${jwt}`
        }
      });
      
      toast.success('Task deleted successfully');
      fetchTasks(farmer.id);
    } catch (error) {
      toast.error('Failed to delete task');
      console.error('Error deleting task:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Schedule Task Card */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6">Schedule New Task</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Task Date</label>
              <Calendar
                mode="single"
                selected={taskDate}
                onSelect={setTaskDate}
                disabled={{ before: new Date() }}
                className="rounded-md border"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Task Description</label>
              <Textarea
                placeholder="Describe your task..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[120px]"
              />
            </div>

            <Button 
              onClick={handleCreateTask} 
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Scheduling...' : 'Schedule Task'}
            </Button>
          </div>
        </Card>

        {/* Scheduled Tasks List */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Scheduled Tasks</h2>
          
          {loading && !tasks.length ? (
            <div className="flex justify-center items-center h-40">
              <p>Loading tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <Card className="p-6 text-center">
              <p className="text-gray-500">No tasks scheduled yet</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <Card key={task.id} className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">
                        {formateTaskDate(task.taskDate)}
                      </h3>
                      <p className="text-gray-600 mt-1">{task.description}</p>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(task.id)}
                      disabled={loading}
                    >
                      Delete
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScheduleTask;