import { ChefHat } from "lucide-react";
import "./YumOraLogo.css";

function YumOraLogo() {
    return (
        <div className="yumora-brand">
            <ChefHat className="chef-hat" size={23} />
            <h2><span>Yum</span></h2>
        </div>
    )
}

export default YumOraLogo;