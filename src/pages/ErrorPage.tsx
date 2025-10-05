import { useEffect } from "react";
import type { AppDispatch, RootState } from "../state/store";
import { useDispatch, useSelector } from "react-redux";
import { errorSlice } from "../state/Slice/errorSlice";

const ErrorPage = () => {
  const { message, code } = useSelector((state: RootState) => state.error);
  const dispatch: AppDispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    return () => {
      dispatch(errorSlice.actions.cleanError());
    };
  }, [dispatch]);

  return (
    <div>
      <div>Ooops...Something went wrong</div>
      <div>{`Error: ${message} a ${code}`}</div>
      <div>{`Error: ${message} a ${code}`}</div>
    </div>
  );
};

export default ErrorPage;
