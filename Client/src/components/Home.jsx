import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import HeroSection from './HeroSection'
import CategoryCarousel from './CategoryCarousel'
import LatestJobs from './LatestJobs'
import Footer from './shared/Footer'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from "axios";

const Home = () => {

  const navigate = useNavigate();
  useGetAllJobs();

  const { user } = useSelector(store => store.auth);

  // ✅ STEP 5: FETCH COMPANIES
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/company/get");

        if (res.data.success) {
          setCompanies(res.data.companies);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchCompanies();
  }, []);

  // redirect recruiter
  useEffect(() => {
    if (user?.role === "recruiter") {
      navigate("/admin/companies");
    }
  }, [user, navigate]);

  return (
    <div>
      <Navbar />
      <HeroSection />
      <CategoryCarousel />
      <LatestJobs />

      {/* ✅ STEP 6: DISPLAY COMPANIES */}
      <div className="px-[6%] my-10">
        <h1 className="text-xl font-bold mb-4">Companies</h1>

        {companies.length === 0 ? (
          <p>No companies found</p>
        ) : (
          companies.map((company) => (
            <div 
              key={company._id} 
              className="border p-3 rounded mb-2"
            >
              <h2 className="font-semibold">
                {company.companyName}
              </h2>
            </div>
          ))
        )}
      </div>

      <Footer />
    </div>
  )
}

export default Home;