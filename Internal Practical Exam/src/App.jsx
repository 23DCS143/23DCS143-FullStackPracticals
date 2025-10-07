import React from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Row from "./components/Row";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCOT7H24qg6FumkWPajBpObJnoIMkaqCgw",
  authDomain: "netfilx-clone-952af.firebaseapp.com",
  projectId: "netfilx-clone-952af",
  storageBucket: "netfilx-clone-952af.firebasestorage.app",
  messagingSenderId: "975890650269",
  appId: "1:975890650269:web:4c291582bae770b1207074",
  measurementId: "G-SD43XSRG1Q"
};

const app = initializeApp(firebaseConfig);
getAnalytics(app);

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <Banner fetchUrl="/trending/all/week" />
      <div className="p-6 space-y-12">
        <Row title="Trending" fetchUrl="/trending/all/week" />
        <Row title="Top Rated Movies" fetchUrl="/movie/top_rated" />
        <Row title="Action Movies" fetchUrl="/discover/movie&with_genres=28" />
        <Row title="Comedy Movies" fetchUrl="/discover/movie&with_genres=35" />
        <Row title="Horror Movies" fetchUrl="/discover/movie&with_genres=27" />
      </div>
    </div>
  );
}



