// // import { getIndustryInsights } from "@/actions/dashboard";
// // import DashboardView from "./_component/dashboard-view";
// import { getUserOnboardingStatus } from "@/actions/user";
// import { redirect } from "next/navigation";

// import { getIndustryInsights } from "@/action/dashboard";
// import DashboardView from "./_components/dashboard-view";
// import { getUserOnboardingStatus } from "@/action/user";
// import { redirect } from "next/navigation";

//new

// import { getIndustryInsights } from "@/action/dashboard";
// import DashboardView from "./_components/dashboard-view";

// const { getUserOnboardingStatus } = require("@/action/user");
// const { redirect } = require("next/navigation");
//till 

// export default async function DashboardPage() {
//   const { isOnboarded } = await getUserOnboardingStatus();

//   // If not onboarded, redirect to onboarding page
//   // Skip this check if already on the onboarding page
//   if (!isOnboarded) {
//     redirect("/onboarding");
//   }

//   const insights = await getIndustryInsights();

//   return (
//     <div className="container mx-auto">
//       <DashboardView insights={insights} />
//     </div>
//   );
// }




// export default async function DashboardPage() {
//     const {isOnboarded}=await getUserOnboardingStatus();
//     const insights = await getIndustryInsights();

//     if(!isOnboarded){
//         redirect("/onboarding");
//     }
//     return ( <div className="container mx-auto">
//       <DashboardView insights={insights} />
//     </div>);
// };

// --- In app/main/dashboard/page.jsx ---


// export default async function DashboardPage() {
//     // 1. FIX: Check onboarding status FIRST
//     const { isOnboarded } = await getUserOnboardingStatus();
    
//     if (!isOnboarded) {
//         redirect("/onboarding");
//     }

//     // 2. FIX: Get insights AFTER confirming user is onboarded
//     const insights = await getIndustryInsights();

//     // 3. FIX: Handle API or Caching Errors
//     if (!insights) {
//       return (
//         <div className="container mx-auto text-center mt-10">
//           <h2 className="text-2xl font-semibold text-destructive">
//             Could not load industry insights
//           </h2>
//           <p className="text-muted-foreground">
//             There was an error fetching your industry data. Please try again later.
//           </p>
//         </div>
//       );
//     }

//     // If all is good, render the dashboard
//     return ( 
//       <div className="container mx-auto">
//         <DashboardView insights={insights} />
//       </div>
//     );
// };

// --- In app/main/dashboard/page.jsx ---

import { getIndustryInsights } from "@/action/dashboard";
import DashboardView from "./_components/dashboard-view";
import { getUserOnboardingStatus } from "@/action/user"; 
import { redirect } from "next/navigation";
import Link from "next/link"; // Import Link

export const revalidate = 0; // Keep this to prevent caching

export default async function DashboardPage() {
    const { isOnboarded } = await getUserOnboardingStatus();
    
    if (!isOnboarded) {
        redirect("/onboarding");
    }

    const insights = await getIndustryInsights();

    // --- FIX ---
    // Handle the case where user is onboarded but has no industry
    // or the AI call failed and there's no cache.
    if (!insights) {
      return (
        <div className="container mx-auto text-center mt-10">
          <h2 className="text-2xl font-semibold text-destructive">
            Could not load industry insights
          </h2>
          <p className="text-muted-foreground mb-4">
            This can happen if your industry isn't set or the AI service is busy.
          </p>
          <Link href="/onboarding">
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md">
              Check Onboarding Settings
            </button>
          </Link>
        </div>
      );
    }
    // --- END FIX ---

    // If all is good, render the dashboard
    return ( 
      <div className="container mx-auto">
        <DashboardView insights={insights} />
      </div>
    );
};