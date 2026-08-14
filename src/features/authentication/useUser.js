// import { useQuery } from "@tanstack/react-query";
// import { getCurrentUser } from "../../services/apiAuth";

// export function useUser() {
//   const { isLoading, data: user } = useQuery({
//     queryKey: ["user"],
//     queryFn: getCurrentUser,
//   });

//   return { isLoading, user, isAuthenticated: user?.role === "authenticated" };
// }
import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../services/apiAuth";

const demoUser = {
  id: "demo-user",
  role: "authenticated",
  user_metadata: {
    full_name: "Demo User",
    avatar_url: "",
  },
};

export function useUser() {
  const { isLoading, data: user } = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
    retry: false,
  });

  return {
    isLoading: false,
    user: user || demoUser,
    isAuthenticated: true,
  };
}
