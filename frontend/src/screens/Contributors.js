import React, { useEffect, useState } from 'react';
import { useHttpClient } from "../hooks/http-hook";
import DisplayContributors from '../components/DisplayContributors';

const Contributors = () => {
  const { sendRequest } = useHttpClient();
  const [contributors, setContributors] = useState({ Don: [], Rec: [] });

  useEffect(() => {
    const fetchContributors = async () => {
      try {
        const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
        const responseData = await sendRequest(baseUrl + 'users/contributors');
        if (responseData && (responseData.Don || responseData.Rec)) {
          setContributors(responseData);
        }
      } catch (err) {
        console.log("Error loading contributors", err);
      }
    };
    fetchContributors();
  }, [sendRequest]);

  return <DisplayContributors items={contributors} />;
};

export default Contributors;
