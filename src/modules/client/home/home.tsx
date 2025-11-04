import Banner from "./components/Banner";
import Web3Browsers from "./components/Web3Browsers";
import Web3Domains from "./components/Web3Domains";
import Web3IntroSection from "./components/Web3IntroSection";
import Web3AppListSection from "./components/Web3AppListSection";
import LatestWeb3Jobs from "./components/LatestWeb3Jobs";
import LatestFreeAiPrompts from "@/modules/client/home/components/LatestFreeAiPrompts";
const Home = () => {
  return (
    <div>
      <Banner />
      <Web3Browsers />
      <Web3Domains />
      <Web3IntroSection />
      <Web3AppListSection />
      <LatestWeb3Jobs />
      <LatestFreeAiPrompts /> 
    </div>
  );  
};

export default Home;
