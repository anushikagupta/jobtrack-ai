import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "@/app/services/authService";

export  const useAuth = () => {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: 0,
  });
};
