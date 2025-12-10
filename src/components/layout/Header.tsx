import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, LogOut} from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";


export const Header = () => {
    const navigate = useNavigate();
    const handleLogout = () => {
      navigate("/");
    };

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-gray-800">
              ExamExpress
            </span>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger>
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" className="h-10 w-10 rounded-full border cursor-pointer" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem
                onClick={handleLogout}
                className="gap-3 text-red-600 cursor-pointer focus:bg-transparent
                focus:outline-none focus:ring-0 hover:bg-gradient-primary hover:text-primary-foreground" >
                <LogOut className="w-5 h-5" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>

          </DropdownMenu>
        </div>
      </header>
  );
};
