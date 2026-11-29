import React, { useEffect, useState } from "react";
import {
  Typography,
  Card,
  CardMedia,
  CardContent,
  Divider,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserPhotos() {
  const { userId } = useParams();

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setPhotos([]);
    setError(false);

    fetchModel("/photosOfUser/" + userId)
      .then((data) => {
        if (!cancelled) {
          setPhotos(data);
        }
      })
      .catch((err) => {
        console.error("Error fetching photos:", err);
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
    return <Typography>Loading photos...</Typography>;
  }

  if (error) {
    return <Typography>Unable to load user photos.</Typography>;
  }

  if (photos.length === 0) {
    return <Typography>No photos found for this user.</Typography>;
  }

  return (
    <div>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Photos
      </Typography>

      {photos.map((photo) => (
        <Card key={photo._id} sx={{ mb: 3 }}>
          <CardMedia
            component="img"
            image={"/images/" + photo.file_name}
            alt="User photo"
            sx={{
              maxHeight: 500,
              objectFit: "contain",
              backgroundColor: "#eee",
            }}
          />

          <CardContent>
            <Typography variant="body2" color="text.secondary">
              Posted: {new Date(photo.date_time).toLocaleString()}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="h6">
              Comments
            </Typography>

            {photo.comments && photo.comments.length > 0 ? (
              photo.comments.map((comment) => (
                <div key={comment._id}>
                  <Typography variant="body2" color="text.secondary">
                    {new Date(comment.date_time).toLocaleString()}
                  </Typography>

                  <Typography>
                    {comment.user ? (
                      <Link to={"/users/" + comment.user._id}>
                        {comment.user.first_name} {comment.user.last_name}
                      </Link>
                    ) : (
                      "Unknown user"
                    )}
                    : {comment.comment}
                  </Typography>

                  <Divider sx={{ my: 1 }} />
                </div>
              ))
            ) : (
              <Typography variant="body2">
                No comments yet.
              </Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;
