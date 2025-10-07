import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomeLayout from "./pages/HomeLayout";
import HomePage from "./pages/home/HomePage";
import BuyMinersPage from "./pages/BuyMiners/BuyMinersPage";
import HostMiningPage from "./pages/hostMining/HostMiningPage";
import MinerRepairPage from "./pages/MinerRepair/MinerRepairPage";
import ErrorPage from "./pages/error/ErrorPage";
import BlogPage from "./pages/blogs/BlogPage";
import SingleBlogPage from "./pages/blogs/SingleBlogPage";
import AbuDhabiHosting from "./pages/abuDhabiHosting/AbuDhabiHosting";
import EthiopiaHosting from "./pages/EthiopiaHosting/EthiopiaHosting";
import AboutUsPage from "./pages/about/AboutUsPage";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import EventsPage from "./pages/eventsPage/EventsPage";
import SingleMinerPage from "./pages/BuyMiners/SingleMinerPage";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "buy-bitcoin-miners-uae",
          element: <BuyMinersPage />,
        },
        {
          path: "buy-bitcoin-miners-uae/:id",
          element: <SingleMinerPage />,
        },
        {
          path: "host-miners",
          element: <HostMiningPage />,
        },
        {
          path: "host-miners/bitcoin-mining-hosting-abu-dhabi",
          element: <AbuDhabiHosting />,
        },
        {
          path: "host-miners/bitcoin-mining-hosting-ethiopia",
          element: <EthiopiaHosting />,
        },
        {
          path: "asic-miner-repair-dubai",
          element: <MinerRepairPage />,
        },
        {
          path: "blogs",
          element: <BlogPage />,
        },
        {
          path: "blogs/:id",
          element: <SingleBlogPage />,
        },
        {
          path: "about-us",
          element: <AboutUsPage />,
        },
        {
          path: "events/:id",
          element: <EventsPage />,
        },
      ],
    },
    {
      path: "/terms_and_conditions",
      element: <TermsAndConditions />,
    },
    {
      path: "/privacy_policy",
      element: <PrivacyPolicy />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
