export const customFetch = (url: string, options?: RequestInit) => {
  return fetch(`${process.env.NEXT_URL}/${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
};
