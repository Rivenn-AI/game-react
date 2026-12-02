import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

// Oddiy useDispatch / useSelector o'rniga typed versiyalari
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
