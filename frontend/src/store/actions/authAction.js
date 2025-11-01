import axios from "axios";

export const USER_REGISTER_SUCCESS = "USER_REGISTER_SUCCESS";
export const USER_REGISTER_FAIL = "USER_REGISTER_FAIL";

export const userRegister = (formData) => async (dispatch) => {
  try {
    const res = await axios.post("http://localhost:5000/api/register", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    dispatch({
      type: USER_REGISTER_SUCCESS,
      payload: res.data,
    });

    console.log("User registered successfully:", res.data);
  } catch (error) {
    dispatch({
      type: USER_REGISTER_FAIL,
      payload: error.response?.data?.message || error.message,
    });

    console.error("Registration failed:", error);
  }
};
