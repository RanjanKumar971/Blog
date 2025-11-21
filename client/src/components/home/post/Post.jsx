import { Card, CardContent, CardMedia, Typography, styled } from "@mui/material";
import { addEllipsis } from "../../../utils/common-utils";

// No need for a separate 'Container' Box. Style the Card itself.
const StyledCard = styled(Card)`
  border: 1px solid #d3cede;
  border-radius: 10px;
  margin: 10px;
  height: 350px; // Set height on the card
  display: flex;
  flex-direction: column;
  overflow: hidden; // Keep this to help with overflow
`;

const Text = styled(Typography)`
  color: #878787;
  font-size: 12px;
  padding: 0 5px 5px 5px;
`;

const Heading = styled(Typography)`
  font-size: 18px;
  font-weight: 600;
  padding: 0 5px 5px 5px;
`;

const Details = styled(Typography)`
  font-size: 14px;
  word-break: break-word;
  padding: 0 5px 5px 5px;
`;

const Post = ({ post }) => {
  const url = post.picture
    ? post.picture
    : "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=752&q=80";

  return (
    // Use the StyledCard directly. Use CardMedia for the image.
    <StyledCard>
      <CardMedia
        component="img"
        height="150"
        image={url}
        alt="post"
      />
      {/* CardContent provides nice default padding */}
      <CardContent sx={{ flexGrow: 1, overflow: 'hidden' }}> {/* Allow content to grow and hide overflow */}
        <Text>{post.categories}</Text>
        <Heading>{addEllipsis(post.title, 20)}</Heading>
        <Text>Author : {post.username}</Text>
        {/* Pass the truncated text to the component */}
        <Details>{addEllipsis(post.description, 155)}</Details>
      </CardContent>
    </StyledCard>
  );
};

export default Post;