// components/NoJobsDialog.tsx
// Popup shown when someone clicks an "Apply" button while HIST has no open jobs.
// Clicking OK closes it and takes the visitor to the Careers page (top of the page).
import { useLocation, useNavigate } from "react-router-dom";
import { Briefcase } from "lucide-react";
import {
   AlertDialog,
   AlertDialogAction,
   AlertDialogContent,
   AlertDialogDescription,
   AlertDialogFooter,
   AlertDialogHeader,
   AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type Props = {
   open: boolean;
   onOpenChange: (open: boolean) => void;
};

export function NoJobsDialog({ open, onOpenChange }: Props) {
   const navigate = useNavigate();
   const { pathname } = useLocation();

   const handleOk = () => {
      onOpenChange(false);
      if (pathname !== "/careers") navigate("/careers");
      window.scrollTo({ top: 0, behavior: "smooth" });
   };

   return (
      <AlertDialog open={open} onOpenChange={onOpenChange}>
         <AlertDialogContent className="max-w-md rounded-2xl border-hist-blue-100 p-8 text-center sm:rounded-2xl">
            <AlertDialogHeader className="items-center space-y-3 text-center sm:text-center">
               <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-hist-blue-50 ring-8 ring-hist-blue-50/50">
                  <Briefcase className="h-8 w-8 text-hist-blue" />
               </span>
               <AlertDialogTitle className="text-2xl font-bold text-gray-900">No Jobs Available</AlertDialogTitle>
               <AlertDialogDescription className="text-base leading-relaxed text-gray-600">
                  There are no job openings at HIST right now. Please check back soon — new positions will be posted on
                  our Careers page.
               </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="mt-4 sm:justify-center">
               <AlertDialogAction
                  onClick={handleOk}
                  className="w-full bg-hist-blue px-10 text-white hover:bg-hist-blue-dark sm:w-auto"
               >
                  OK
               </AlertDialogAction>
            </AlertDialogFooter>
         </AlertDialogContent>
      </AlertDialog>
   );
}

export default NoJobsDialog;
