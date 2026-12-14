import "./css/LandingPage.css";
import Page from "./Page.jsx";
import ProfileMenu from "./ProfileMenu.jsx";
import TelegramChat from "./TelegramChat.jsx";
import Profile from "./Profile.jsx"

const LandingPage = () => {
  return (
      <div className="app_container">
           <Profile />
      <Page />
          <TelegramChat />
         
    </div>
  );
};

export default LandingPage;
