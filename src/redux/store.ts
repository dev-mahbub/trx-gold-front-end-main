
import { combineReducers, configureStore } from '@reduxjs/toolkit'
import authReducher from "./features/auth/authSlice";
import { baseApi } from './api/baseApi';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER, } from "redux-persist";
import storage from 'redux-persist/lib/storage';
import emailVerifyReducer from './features/auth/emailVerifySlice';
import userInfoReducer from './slices/userInfoSlice';

const persistConfig = {
    key: 'auth',
    storage
}
const persistEmailVerify = {
    key: "emailVerify",
    storage: storage,
  };

  const rootReducer = combineReducers({
    [baseApi.reducerPath]: baseApi.reducer,
    auth: persistReducer(persistConfig, authReducher),
    emailVerify: persistReducer(persistEmailVerify, emailVerifyReducer),
    userInfo: userInfoReducer,
  });


  export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }).concat(baseApi.middleware),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
export const persistor = persistStore(store);