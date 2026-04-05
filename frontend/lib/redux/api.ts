import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Product, Branch, Order } from '@/types';

export interface InstagramPost {
  id: string;
  postUrl: string;
  imagePreview?: string;
  preview?: string;
  isVisible: boolean;
  sortOrder: number;
}

export interface Category {
  id: string;
  name: string;
}

export interface FranchiseInquiry {
  id: string;
  name: string;
  phone: string;
  city: string;
  investmentRange?: string;
  message: string;
  status?: string;
  createdAt?: string;
}

export interface CreateOrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface CreateOrderRequest {
  branchId: string;
  userId?: string;
  orderSource?: 'WEBSITE' | 'ADMIN_PANEL';
  customerName?: string;
  customerPhone?: string;
  total: number;
  taxAmount?: number;
  paymentStatus?: 'PENDING' | 'PAID' | 'FAILED';
  paymentMethod?: 'UPI' | 'COD' | 'CARD' | 'CASH' | string;
  items: CreateOrderItem[];
}

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  }),
  tagTypes: ['Products', 'Orders', 'Branches', 'Instagram', 'Inquiries', 'Inventory', 'Categories'],
  endpoints: (builder) => ({
    // Instagram
    getInstagramPosts: builder.query<InstagramPost[], void>({
      query: () => '/instagram',
      providesTags: ['Instagram'],
    }),
    createInstagramPost: builder.mutation<InstagramPost, Partial<InstagramPost>>({
      query: (body) => ({
        url: '/instagram',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Instagram'],
    }),
    updateInstagramPost: builder.mutation<InstagramPost, { id: string; data: Partial<InstagramPost> }>({
      query: ({ id, data }) => ({
        url: `/instagram/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Instagram'],
    }),
    deleteInstagramPost: builder.mutation<void, string>({
      query: (id) => ({
        url: `/instagram/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Instagram'],
    }),

    // Products
    getProducts: builder.query<Product[], boolean | undefined>({
      query: (isRawMaterial) =>
        `/products${isRawMaterial !== undefined ? `?isRawMaterial=${isRawMaterial}` : ''}`,
      providesTags: ['Products'],
    }),
    getProductById: builder.query<Product, string>({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [{ type: 'Products', id }],
    }),
    createProduct: builder.mutation<Product, Partial<Product>>({
      query: (body) => ({
        url: '/products',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Products', 'Categories'],
    }),
    updateProduct: builder.mutation<Product, { id: string; data: Partial<Product> }>({
      query: ({ id, data }) => ({
        url: `/products/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Products', id }, 'Products'],
    }),
    deleteProduct: builder.mutation<void, string>({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Products', 'Categories'],
    }),

    // Branches
    getBranches: builder.query<Branch[], void>({
      query: () => '/branches',
      providesTags: ['Branches'],
    }),
    createBranch: builder.mutation<Branch, Partial<Branch>>({
      query: (body) => ({
        url: '/branches',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Branches'],
    }),
    deleteBranch: builder.mutation<void, string>({
      query: (id) => ({
        url: `/branches/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Branches'],
    }),

    // Inventory
    getInventoryByBranch: builder.query<any[], string>({
      query: (branchId) => `/inventory/${branchId}`,
      providesTags: ['Inventory'],
    }),
    updateInventory: builder.mutation<any, { branchId: string; productId: string; data: any }>({
      query: ({ branchId, productId, data }) => ({
        url: `/inventory/${branchId}/${productId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Inventory'],
    }),

    // Inquiries
    getInquiries: builder.query<FranchiseInquiry[], void>({
      query: () => '/inquiries',
      providesTags: ['Inquiries'],
    }),
    createInquiry: builder.mutation<FranchiseInquiry, Partial<FranchiseInquiry>>({
      query: (body) => ({
        url: '/inquiries',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Inquiries'],
    }),

    // Orders
    getOrders: builder.query<Order[], { branchId?: string; userId?: string }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) {
            queryParams.append(key, value as string);
          }
        });
        const qs = queryParams.toString();
        return `/orders${qs ? `?${qs}` : ''}`;
      },
      providesTags: ['Orders'],
    }),
    createOrder: builder.mutation<Order, CreateOrderRequest>({
      query: (body) => ({
        url: '/orders',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Orders', 'Inventory'],
    }),
    updateOrderStatus: builder.mutation<Order, { id: string; data: { status: string } }>({
      query: ({ id, data }) => ({
        url: `/orders/${id}/status`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Orders'],
    }),

    // Categories
    getCategories: builder.query<Category[], void>({
      query: () => '/categories',
      providesTags: ['Categories'],
    }),
  }),
});

export const {
  useGetInstagramPostsQuery,
  useCreateInstagramPostMutation,
  useUpdateInstagramPostMutation,
  useDeleteInstagramPostMutation,
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetBranchesQuery,
  useGetInventoryByBranchQuery,
  useUpdateInventoryMutation,
  useGetInquiriesQuery,
  useCreateInquiryMutation,
  useGetOrdersQuery,
  useCreateOrderMutation,
  useUpdateOrderStatusMutation,
  useCreateBranchMutation,
  useDeleteBranchMutation,
  useGetCategoriesQuery,
} = baseApi;
