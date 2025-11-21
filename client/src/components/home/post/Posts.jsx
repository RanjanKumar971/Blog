import { useEffect, useState } from "react";
import { API } from "../../../service/api";
import { Box, Grid } from "@mui/material";
import { Link, useSearchParams } from "react-router-dom";

//componets
import Post from "./Post";

const Posts = () => {
  const [posts, setPosts] = useState([]);

  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  useEffect(() => {
    const featchData = async () => {
      let res = await API.getAllPosts({ category: category || "" });
      if (res.isSuccess) {
        setPosts(res.data);
      }
    };
    featchData();
  }, [category]);

  return (
    <>
    <Grid container spacing={3}>
      {posts?.length ? (
      
        posts.map((post) => (
          <Grid item lg={4} sm={6} xs={12} key={post._id} sx={{ display: 'flex' }}>
            <Link
              style={{ textDecoration: "none", color: "inherit" }}
              to={`details/${post._id}`}
            >
              <Post post={post} />
            </Link>
          </Grid>
        ))
      ) : (
        <Box sx={{ color: "#878787", margin: "30px 80px", fontSize: 18 }}>
          No data is available for selected category
        </Box>
      )}
      </Grid>
    </>
  );
};

export default Posts;
