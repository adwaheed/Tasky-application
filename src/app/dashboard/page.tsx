"use client"
import { useEffect } from "react"
import { AuroraBackground } from "@/components/aurora-background"
import TaskTable from "@/components/TaskTable"
import { useGetProfileQuery } from "@/lib/services/api"
import { useDispatch } from "react-redux"
import { setCredentials } from "@/lib/features/auth/authSlice"

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { data: userData, refetch } = useGetProfileQuery();

  useEffect(() => {
    // Fetch user data and update Redux store on page load
    const updateUserData = async () => {
      try {
        const result = await refetch().unwrap();
        if (result?.data) {
          // Get the token from the current state or cookies
          const token = document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1] || '';
          dispatch(setCredentials({ user: result.data, token }));
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };

    updateUserData();
  }, []); // Empty dependency array to run only once on mount

  return (
    <AuroraBackground>
      <div className="container mx-auto py-8 z-50 min-h-screen max-h-fit">
        <TaskTable />
      </div>
    </AuroraBackground>
  );
};

export default DashboardPage;