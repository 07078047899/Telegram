import "./css/Page.css";
import Menu from "./menu.jsx";
import All from "./all.jsx";
import Archived from "./Archived.jsx";
import ChatCard from "./ChatCard.jsx";

const Page = () => {
  return (
    <section className="main_body">
      <div className="chat_container">
        <div className="chat_holder">
          <Menu />
          <All />
          <Archived />

          <div className="chat_list">
            <ChatCard
              image="src/assets/teleg.png"
              name="Telegram"
              message="Login code: **. Do not give this code to...."
              time="23:46"
              unread="3"
            />
            <ChatCard
              image="src/assets/profile.jpg"
              name="Virtous Woman"
              message="Hi dear, how have you been?"
              time="11:22"
              unread="1"
            />
            <ChatCard
              image="src/assets/image1.jpeg"
              name="Ladies Corner with Dr. Uzy"
              message="Hi Ladies, Please remember to check..."
              time="19:05"
              unread="12"
            />
            <ChatCard
              image="src/assets/aboki.jpg"
              name="Enoch"
              message="brotherly, howfar"
              time="Sun"
              unread="2"
            />
            <ChatCard
              image="src/assets/rayna1.jpg"
              name="Rayna"
              message="Hi UncleT, hope you're good"
              time="Sun"
              unread="12"
            />
            <ChatCard
              image="src/assets/young.jpg"
              name="Young Owner"
              message="I like as you don forsake me"
              time="Sun"
              unread="11"
            />
            <ChatCard
              image="src/assets/nationalG.jpg"
              name="Alozie"
              message="Thank you very much"
              time="Yesterday"
              unread="13"
            />
            <ChatCard
              image="src/assets/baseman.jpg"
              name="AB Base"
              message="How you dey na"
              time="Yesterday"
              unread="2"
            />
            <ChatCard
              image="src/assets/israel.jpg"
              name="Israel"
              message="How your side na"
              time="Yesterday"
              unread="4"
            />
            <ChatCard
              image="src/assets/mybaby.jpg"
              name="Ma bby"
              message="you ehhhh... no wahala"
              time="Monday"
              unread="4"
            />
            <ChatCard
              image="src/assets/captain.jpg"
              name="Captain"
              message="Have you seen the message?"
              time="Monday"
              unread="6"
            />
            <ChatCard
              image="src/assets/joelfresh.jpg"
              name="Joel Fresh"
              message="Thank you bro"
              time="Monday"
              unread="1"
            />
            <ChatCard
              image="src/assets/tsp.jpg"
              name="The Secret Place"
              message="Good day everyone"
              time="Sunday"
              unread="5"
            />
            /*{" "}
            <ChatCard
              image="src/assets/iii.jpg"
              name="Frontend Developers"
              message="James: Check the assignment"
              time="Sunday"
              unread="25"
            />
            <ChatCard
              image="src/assets/coffeelady.jpeg.avif"
              name="Church Family"
              message="Sunday service was wonderful"
              time="Saturday"
              unread="12"
            />
            <ChatCard
              image="src/assets/faith.jpg"
              name="Faith"
              message="I will call you later"
              time="Saturday"
              unread="14"
            />
            <ChatCard
              image="src/assets/seyi.jpg"
              name="Seyi"
              message="Thank you sir"
              time="Friday"
              unread="2"
            />
            <ChatCard
              image="src/assets/mona.png"
              name="MBass"
              message="No wahala na... i dey with you"
              time="Friday"
              unread="5"
            />
            <ChatCard
              image="src/assets/web.jpg"
              name="Web Development Class"
              message="Tutor: Submit your projects"
              time="Thursday"
              unread="18"
            />
            <ChatCard
              image="src/assets/o.jpg"
              name="Official Updates"
              message="Welcome to our channel"
              time="Wednesday"
              unread="5"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page;
