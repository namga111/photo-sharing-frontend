import React, { useEffect, useState } from "react";
import { Typography, Button } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserDetail() {
  const { userId } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setUser(null);
    setError(false);

    fetchModel("/user/" + userId)
      .then((data) => {
        if (!cancelled) {
          setUser(data);
        }
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        if (!cancelled) {
          setError(true);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (loading) {
    return <Typography>Loading user information...</Typography>;
  }

  if (error || !user) {
    return <Typography>Không tìm thấy người dùng.</Typography>;
  }

  return (
    <div>
      <Typography variant="h5">
        {user.first_name} {user.last_name}
      </Typography>

      <Typography>
        <strong>Location:</strong> {user.location}
      </Typography>

      <Typography>
        <strong>Occupation:</strong> {user.occupation}
      </Typography>

      <Typography>
        <strong>Description:</strong> {user.description}
      </Typography>

      <Button
        component={Link}
        to={"/photos/" + user._id}
        variant="contained"
        sx={{ marginTop: 2 }}
      >
        View Photos
      </Button>
    </div>
  );
}

export default UserDetail;
