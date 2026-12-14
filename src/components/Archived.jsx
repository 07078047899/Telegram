import "./css/Archived.css"
import { BiArchive } from "react-icons/bi";

const Archived = () => {
  return (
       <div className="archive">
          <div className="archive_icon_holder">
              <div className="archive_icon"><BiArchive /></div>
          </div>
          <div className="texts">
              <h3>Archived Chats</h3>
              <p>Blessing, Janet, Benita</p>
              </div>
      </div>
  ) 
}

export default Archived