
import Navbar from '../Navbar';
import Banner from '../Banner';
import AboutMe from '../AboutMe';
import Footer from '../Footer';

const MainLayout = () => {
   
    return (
        <div id='my-work'  >
            <Navbar></Navbar>
            <Footer></Footer>
            {/* <Banner></Banner>
            <AboutMe></AboutMe> */}
        </div>
    );
};

export default MainLayout;