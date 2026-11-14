/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from "../context/auth-context";
import { useHttpClient } from "../hooks/http-hook";
import DisplayUserDonFood from '../components/DisplayUserDonFood';
import Header from '../components/Header';
import Footer from '../components/Footer';

const UserDonFood = () => {
  const auth = useContext(AuthContext);
  const { sendRequest } = useHttpClient();
  const [loadedFood, setLoadedFood] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      const baseUrl = process.env.REACT_APP_NODE_BASE_API_URL || process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
      try {
        const responseData = await sendRequest(
          baseUrl + 'users/viewdonatedfood',
          'POST',
          JSON.stringify({}),
          {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + auth.token
          }
        );
        setLoadedFood(responseData);
      } catch (err) {
        console.log("Error loading donated food", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, [sendRequest, auth.token]);

  if (loading || !loadedFood) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
        <Header />
        <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px' }}>
          <div className="text-center">
            <div className="spinner-border" style={{ color: 'var(--primary)', width: '3rem', height: '3rem' }} role="status">
              <span className="sr-only">Loading...</span>
            </div>
            <p style={{ marginTop: '16px', color: 'var(--text-muted)', fontWeight: 500 }}>Loading your donations...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return <DisplayUserDonFood items={loadedFood} />;
};

export default UserDonFood;
