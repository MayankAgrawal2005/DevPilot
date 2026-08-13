

// const API_BASE_URL =
//   process.env.NEXT_PUBLIC_API_URL ||
//   "http://localhost:5000/api/v1";

// type RequestOptions = {
//   method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
//   body?: unknown;
//   token?: string; 
//   responseType?: "json" | "blob";
// };

// export const api = async <T>(
//   endpoint: string,
//   options: RequestOptions = {}
// ): Promise<T> => {
//   const {
//     method = "GET",
//     body,
//     token,
//   } = options;

//   const headers: HeadersInit = {};

//   if (!(body instanceof FormData)) {
//     headers["Content-Type"] = "application/json";
//   }

//   if (token) {
//     headers.Authorization = `Bearer ${token}`;
//   }

//   const response = await fetch(
//     `${API_BASE_URL}${endpoint}`,
//     {
//       method,
//       headers,
//       body:
//         body instanceof FormData
//           ? body
//           : body
//           ? JSON.stringify(body)
//           : undefined,
//     }
//   );

//   const data = await response.json();

//   if (!response.ok) {
//     throw new Error(
//       data.message || "Something went wrong"
//     );
//   }

//   return data;
// };


const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api/v1";

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
  responseType?: "json" | "blob";
};

export const api = async <T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> => {
  const {
    method = "GET",
    body,
    token,
    responseType = "json",
  } = options;

  const headers: HeadersInit = {};

  if (!(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      method,
      headers,
      body:
        body instanceof FormData
          ? body
          : body
          ? JSON.stringify(body)
          : undefined,
    }
  );

  if (!response.ok) {
    const errorData = await response.json();

    throw new Error(
      errorData.message || "Something went wrong"
    );
  }

  if (responseType === "blob") {
    return (await response.blob()) as T;
  }

  return (await response.json()) as T;
};