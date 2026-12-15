import React, { useEffect, useState } from "react";
import {
  Typography,
  Card,
  CardMedia,
  CardContent,
  Divider,
  TextField,
  Button,
  Alert,
} from "@mui/material";
import { Link, useParams, useLocation } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

import {
  API_BASE_URL,
} from "../../lib/fetchModelData";

function UserPhotos() {
  const { userId } = useParams();

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [commentInputs, setCommentInputs] = useState({});
  const [commentErrors, setCommentErrors] = useState({});
  const [submittingPhotoId, setSubmittingPhotoId] = useState(null);
  const location = useLocation();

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
  }, [userId, location.search]);

  // Submit a new comment
  async function handleCommentSubmit(photoId, event) {
    event.preventDefault();

    const commentText = (commentInputs[photoId] || "").trim();

    if (!commentText) {
      setCommentErrors((prev) => ({
        ...prev,
        [photoId]: "Comment cannot be empty.",
      }));
      return;
    }

    setSubmittingPhotoId(photoId);

    setCommentErrors((prev) => ({
      ...prev,
      [photoId]: "",
    }));

    try {
      const newComment = await fetchModel(
        "/commentsOfPhoto/" + photoId,
        {
          method: "POST",
          body: JSON.stringify({
            comment: commentText,
          }),
        }
      );

      // Update the photo comments immediately
      setPhotos((prevPhotos) =>
        prevPhotos.map((photo) =>
          photo._id === photoId
            ? {
                ...photo,
                comments: [
                  ...(photo.comments || []),
                  newComment,
                ],
              }
            : photo
        )
      );

      // Clear input after successful submission
      setCommentInputs((prev) => ({
        ...prev,
        [photoId]: "",
      }));

    } catch (err) {
      console.error("Error adding comment:", err);

      setCommentErrors((prev) => ({
        ...prev,
        [photoId]: err.message || "Unable to add comment.",
      }));
    } finally {
      setSubmittingPhotoId(null);
    }
  }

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
  	     image={`${API_BASE_URL}/images/${photo.file_name}`}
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

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Add a comment
            </Typography>

            <form
              onSubmit={(event) =>
                handleCommentSubmit(photo._id, event)
              }
            >
              <TextField
                fullWidth
                multiline
                minRows={2}
                maxRows={4}
                size="small"
                placeholder="Write your comment..."
                value={commentInputs[photo._id] || ""}
                onChange={(event) => {
                  const value = event.target.value;

                  setCommentInputs((prev) => ({
                    ...prev,
                    [photo._id]: value,
                  }));

                  setCommentErrors((prev) => ({
                    ...prev,
                    [photo._id]: "",
                  }));
                }}
              />

              {commentErrors[photo._id] && (
                <Alert severity="error" sx={{ mt: 1 }}>
                  {commentErrors[photo._id]}
                </Alert>
              )}

              <Button
                type="submit"
                variant="contained"
                size="small"
                sx={{ mt: 1 }}
                disabled={
                  submittingPhotoId === photo._id ||
                  !(commentInputs[photo._id] || "").trim()
                }
              >
                {submittingPhotoId === photo._id
                  ? "Posting..."
                  : "Post Comment"}
              </Button>
            </form>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;
