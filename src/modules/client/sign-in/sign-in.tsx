import FormLogin from "@/modules/client/sign-in/components/FormLogin";
import Banner from "./components/Banner";
import BannerBottom from "@/modules/client/sign-in/components/BannerBottom";


const SignIn = () => {
  return (
    <div>
      <Banner />
      <FormLogin /> 
      <BannerBottom />
    </div>
  );  
};

export default SignIn;   
