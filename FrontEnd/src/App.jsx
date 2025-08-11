import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import {
  getOtherUsersThunk,
  getProfileThunk,
} from "./store/slice/user/user.thunk";
import { useDispatch, useSelector } from "react-redux";

function App() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getProfileThunk());
  }, [dispatch]);

  useEffect(() => {
    if (user?._id) {
      dispatch(getOtherUsersThunk());
    }
  }, [dispatch, user]);

  return <Toaster position="top-right" reverseOrder={false} />;
}

export default App;
