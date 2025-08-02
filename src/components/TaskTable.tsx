"use client"
import { useState, useEffect } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/hooks/useAuth"
import {
  useGetTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  useGetAllUsersQuery,
  Task,
} from "@/lib/services/api"
import { toast } from "sonner"
import { Loader2, Plus, Trash2 } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

// Extend the Task type to include the assignedBy field
type ExtendedTask = Omit<Task, 'createdBy'> & {
  assignedBy: {
    _id: string;
    name: string;
    email: string;
  };
};

interface TaskError {
  data?: {
    message?: string;
  };
  message?: string;
}

const TaskTable = () => {
  const { refetch: refetchTasks } = useGetTasksQuery();
  const { user } = useAuth();
  const { data: tasksData, isLoading: isLoadingTasks } = useGetTasksQuery() as { data?: { data: ExtendedTask[] }, isLoading: boolean };
  const { data: usersData } = useGetAllUsersQuery();
  const [createTask] = useCreateTaskMutation();
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedTaskUpdate, setSelectedTaskUpdate] = useState<{
    taskId: string;
    newStatus: Task['status'];
  } | null>(null);
  const [selectedTaskDelete, setSelectedTaskDelete] = useState<{
    taskId: string;
    title: string;
  } | null>(null);
  const [newTask, setNewTask] = useState({
    title: "",
    assignedTo: "",
  });

  // Remove the useEffect since we don't need to set assignedBy anymore
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Task update interface for WebSocket events (if needed in the future)
  // interface TaskUpdateData {
  //   type: 'NEW_TASK' | 'TASK_UPDATED' | 'TASK_DELETED';
  //   task: {
  //     _id: string;
  //     title: string;
  //     status: string;
  //     assignedTo: {
  //       _id: string;
  //       name: string;
  //     };
  //     assignedBy: {
  //       _id: string;
  //       name: string;
  //     };
  //   };
  //   updatedBy?: string;
  //   title?: string; // For deletion events
  // }

  // Set up automatic refresh of tasks
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Set up a polling interval to refresh tasks periodically
    const intervalId = setInterval(() => {
      refetchTasks();
    }, 30000); // Refresh every 30 seconds
    
    return () => {
      clearInterval(intervalId);
    };
  }, [refetchTasks]);

  const formatTimeAgo = (dateStr: string) => {
    // Only format dates on client side
    if (typeof window === 'undefined') return '';
    const date = new Date(dateStr);
    return formatDistanceToNow(date, { addSuffix: true });
  };
  

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.assignedTo) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await createTask(newTask);
      if ('error' in result) {
        throw result.error;
      }
      
      toast.success("Task created successfully");
      
      // Refresh tasks to show the new task
      refetchTasks();
      
      setIsCreateDialogOpen(false);
      setNewTask({ title: "", assignedTo: "" });
    } catch (error) {
      const err = error as TaskError;
      console.error('Create task error:', err);
      toast.error(err.data?.message || err.message || "Failed to create task");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = (taskId: string, newStatus: Task['status']) => {
    setSelectedTaskUpdate({ taskId, newStatus });
    setIsStatusDialogOpen(true);
  };

  const handleStatusUpdateConfirm = async () => {
    if (!selectedTaskUpdate) return;

    try {
      setIsSubmitting(true);
      
      await updateTask({ 
        id: selectedTaskUpdate.taskId, 
        status: selectedTaskUpdate.newStatus 
      }).unwrap();
      
      toast.success("Task status updated successfully");
      
      // Close dialog and reset state
      setIsStatusDialogOpen(false);
      setSelectedTaskUpdate(null);
      
      // Refresh tasks to show the updated status
      refetchTasks();
    } catch (error) {
      const err = error as TaskError;
      console.error('Update task error:', err);
      toast.error(err.data?.message || err.message || "Failed to update task status");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTaskInitiate = (taskId: string, taskTitle: string) => {
    setSelectedTaskDelete({ taskId, title: taskTitle });
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteTaskConfirm = async () => {
    if (!selectedTaskDelete) return;
    
    try {
      setIsSubmitting(true);
      const result = await deleteTask(selectedTaskDelete.taskId);
      
      // Check if the result contains an error
      if ('error' in result) {
        console.error('Delete task error:', result.error);
        const errorMessage = 
          typeof result.error === 'object' && result.error !== null && 'data' in result.error
            ? ((result.error.data as { message?: string })?.message || "Failed to delete task")
            : "Failed to delete task";
        toast.error(errorMessage);
        return;
      }
      
      toast.success("Task deleted successfully");
      
      // Close dialog and reset state
      setIsDeleteDialogOpen(false);
      setSelectedTaskDelete(null);
      
      // Refresh tasks to remove the deleted task
      refetchTasks();
    } catch (error: unknown) {
      console.error('Delete task error:', error);
      const errorMsg = error instanceof Error ? error.message : "Failed to delete task";
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingTasks) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4 min-h-[calc(100vh-140px)]">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-black dark:text-white">Tasks</h2>
        {user && (
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="cursor-pointer">
                <Plus className="w-4 h-4 mr-2" />
                Create Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
                <DialogDescription>
                  Create a new task and assign it to a team member
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateTask} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <Input
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="Task title"
                    required
                  />
                </div>


                <div className="space-y-2">
                  <label className="text-sm font-medium">Assign To</label>
                  <Select
                    value={newTask.assignedTo}
                    onValueChange={(value) => setNewTask({ ...newTask, assignedTo: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select team member" />
                    </SelectTrigger>
                    <SelectContent>
                      {usersData?.data.map((member) => (
                        <SelectItem key={member._id} value={member._id}>
                          {member._id === user?._id ? (
                            <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 inline-block text-transparent bg-clip-text font-semibold">
                              You
                            </span>
                          ) : member.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <DialogFooter>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting || newTask.title.length < 3 || !newTask.assignedTo}
                    className="cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      "Create Task"
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Task</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Assigned By</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>Actions</TableHead>
              {user?.role === 'ADMIN' && <TableHead>Remove</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Filter tasks based on user role */}
            {(() => {
              const filteredTasks = tasksData?.data?.filter(task => {
                if (!user) return false;
                if (user.role === 'ADMIN') return true;
                return (
                  task.assignedTo?._id === user._id || 
                  task.assignedBy?._id === user._id
                );
              }) || [];

              if (filteredTasks.length === 0) {
                return (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                      No tasks available
                    </TableCell>
                  </TableRow>
                );
              }

              return filteredTasks.map((task) => 
              <TableRow key={task._id}>
                <TableCell className="font-medium text-black dark:text-white">{task.title}</TableCell>
                <TableCell className="text-black dark:text-white">
                  {task.assignedTo?._id === user?._id ? (
                    <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 inline-block text-transparent bg-clip-text font-semibold">
                      You
                    </span>
                  ) : task.assignedTo?.name || 'N/A'}
                </TableCell>
                <TableCell className="text-black dark:text-white">
                  {task.assignedBy?._id === user?._id ? (
                    <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 inline-block text-transparent bg-clip-text font-semibold">
                      You
                    </span>
                  ) : task.assignedBy?.name || 'N/A'}
                </TableCell>
                <TableCell className="text-black dark:text-white">{formatTimeAgo(task.createdAt)}</TableCell>
                <TableCell>
                  <div className="text-black dark:text-white flex items-center gap-2">
                    <Select
                      value={task.status}
                      onValueChange={(value) => 
                        handleStatusChange(task._id, value as Task['status'])
                      }
                      disabled={!user}
                    >
                      <SelectTrigger className="w-[150px] flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full animate-pulse ${
                            task.status === 'PENDING' ? 'bg-yellow-500' :
                            task.status === 'IN_PROGRESS' ? 'bg-orange-500' :
                            task.status === 'COMPLETED' ? 'bg-green-500' : ''
                          }`} />
                          <SelectValue />
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PENDING" className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-yellow-500" />
                          Pending
                        </SelectItem>
                        <SelectItem value="IN_PROGRESS" className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-orange-500" />
                          In Progress
                        </SelectItem>
                        <SelectItem value="COMPLETED" className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500" />
                          Completed
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TableCell>
                {user?.role === 'ADMIN' && (
                  <TableCell>
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => handleDeleteTaskInitiate(task._id, task.title)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      </TableCell>
                    )}
              </TableRow>
              );
            })()}
          </TableBody>
        </Table>
      </div>

      {/* Status Update Dialog */}
      <Dialog open={isStatusDialogOpen} onOpenChange={setIsStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Task Status</DialogTitle>
            <DialogDescription>
              Are you sure you want to update this task&apos;s status to{' '}
              {selectedTaskUpdate?.newStatus.toLowerCase().replace('_', ' ')}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 justify-end">
            <Button
              variant="outline"
              onClick={() => {
                setIsStatusDialogOpen(false);
                setSelectedTaskUpdate(null);
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleStatusUpdateConfirm}>
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Task Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Task</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the task &quot;{selectedTaskDelete?.title}&quot;? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 justify-end">
            <Button
              variant="outline"
              onClick={() => {
                setIsDeleteDialogOpen(false);
                setSelectedTaskDelete(null);
              }}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteTaskConfirm}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TaskTable;