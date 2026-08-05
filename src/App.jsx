import Header from "./components/Header";
import Hero from "./components/Hero";
import LatestPost from "./components/LatestPost";
import Newsletters from "./components/Newsletters";
import Topvideos from "./components/Topvideos";
import PopularPosts from "./components/PopularPost"
import Footer from "./components/Footer"
import Shopitnow from "./components/Shopitnow"

function app() {
  return (
    <>
      <Header />
      <Hero />
      <LatestPost />
      <PopularPosts />
      <Topvideos />
      <Shopitnow />
      <Newsletters />
      <footer />
    </>
  );
}

export default app;
