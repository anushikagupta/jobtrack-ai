export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    signup: "/auth/signup",
  },
  applications: {
    base: "/applications",
    detail: (applicationId: string) =>
      `/applications/${applicationId}`,
  },
} as const;
