import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setUser, deleteUser } from "../store/user";
import axios from "axios";

const useAuthLoader = () => {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/me", {
          withCredentials: true,
        });

        if (res.data?.user) {
          dispatch(setUser(res.data.user));
        }
      } catch (err) {
        dispatch(deleteUser());
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [dispatch]);

  return loading;
};

export default useAuthLoader;
