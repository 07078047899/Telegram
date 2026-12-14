import "./css/Profile.css";
import { RiArrowDropDownLine } from "react-icons/ri";
import ProfileMenu from "./ProfileMenu";
import { CgProfile } from "react-icons/cg";
import { BiGroup } from "react-icons/bi";
import { GoMegaphone } from "react-icons/go";
import { RiContactsLine } from "react-icons/ri";
import { IoCallOutline } from "react-icons/io5";
import { IoBookmarkOutline } from "react-icons/io5";
import { RiSettings3Line } from "react-icons/ri";
import { LuMoon } from "react-icons/lu";

const Profile = () => {
  return (
    <div className="profile-container">
      {/* <article className="profile-top-container"></article> */}
      <article className="profile-down-container">
        <aside className="profile-conent-up">
          <section className="profile-wrapper">
            <div className="pic-hold">
              <img
                src="src/assets/coffeelady.jpeg.avif"
                alt=""
                className="pic-wrap"
              />
            </div>
            <div className="prof-header">
              <div className="prof-name">
                <p>SirT</p>
                <span>Set Emoji Status</span>
              </div>
              <aside className="icon">
                <RiArrowDropDownLine />
              </aside>
            </div>
            <ProfileMenu ico={<CgProfile />} list1="Profile" item={true} />
            <ProfileMenu ico={<BiGroup />} list1="New Group" item={true} />
            <ProfileMenu ico={<GoMegaphone />} list1="New Channel" item={true} />
            <ProfileMenu ico={<RiContactsLine />} list1="Contacts" item={true} />
            <ProfileMenu ico={<IoCallOutline />} list1="Calls" item={true} />
            <ProfileMenu
              ico={<IoBookmarkOutline />}
              list1="Saved Messages"
              item={true}
            />
            <ProfileMenu ico={<RiSettings3Line />} list1="Settings" item={true} />
            <ProfileMenu ico={<LuMoon />} list1="Night Mode" item={false} />
          </section>
        </aside>
        <div className="prof-down-content">
          <article className="tel">
            <span>Telegram Desktop</span>
          </article>
          <aside className="ver">
            <span>Version 7.3.1 x64-About</span>
          </aside>
        </div>
      </article>
    </div>
  );
};

export default Profile;