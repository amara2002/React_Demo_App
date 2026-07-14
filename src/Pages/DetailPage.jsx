import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Chip,
  Grid,
  Divider,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  AppBar,
  Toolbar,
  IconButton
} from '@mui/material';
import { ArrowBack, Person, Email, Business, LocationOn, Phone, Work } from '@mui/icons-material';
import { api } from '../services/api';
import LoadingSpinner from '../Components/common/LoadingSpinner';
import ErrorMessage from '../Components/common/ErrorMessage';

const DetailPage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUserDetails();
  }, [userId]);

  const fetchUserDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch user details and posts in parallel
      const [userData, postsData] = await Promise.all([
        api.getUser(userId),
        api.getUserPosts(userId)
      ]);
      
      setUser(userData);
      setUserPosts(postsData.slice(0, 5)); // Show only first 5 posts
    } catch (err) {
      setError(err.message || 'Failed to fetch user details');
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    navigate('/main');
  };

  if (loading) {
    return <LoadingSpinner message="Loading user details..." />;
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <ErrorMessage message={error} />
        <Button variant="contained" onClick={handleGoBack} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Container>
    );
  }

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <ErrorMessage message="User not found" />
        <Button variant="contained" onClick={handleGoBack} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Container>
    );
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={handleGoBack}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            User Details
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Person sx={{ fontSize: 60, color: '#1976d2', mr: 2 }} />
            <Box>
              <Typography variant="h4" component="h1">
                {user.name}
              </Typography>
              <Typography variant="subtitle1" color="textSecondary">
                @{user.username}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Personal Information
                  </Typography>
                  <List>
                    <ListItem>
                      <Email sx={{ mr: 2, color: '#1976d2' }} />
                      <ListItemText primary="Email" secondary={user.email} />
                    </ListItem>
                    <ListItem>
                      <Phone sx={{ mr: 2, color: '#1976d2' }} />
                      <ListItemText primary="Phone" secondary={user.phone} />
                    </ListItem>
                    <ListItem>
                      <Work sx={{ mr: 2, color: '#1976d2' }} />
                      <ListItemText 
                        primary="Company" 
                        secondary={
                          <>
                            <div>{user.company?.name}</div>
                            <div style={{ fontSize: '0.875rem', color: '#666' }}>
                              {user.company?.catchPhrase}
                            </div>
                          </>
                        } 
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Address
                  </Typography>
                  <List>
                    <ListItem>
                      <LocationOn sx={{ mr: 2, color: '#1976d2' }} />
                      <ListItemText 
                        primary="Location" 
                        secondary={
                          <>
                            <div>{user.address?.street}</div>
                            <div>{user.address?.suite}</div>
                            <div>{user.address?.city}, {user.address?.zipcode}</div>
                          </>
                        } 
                      />
                    </ListItem>
                    <ListItem>
                      <Business sx={{ mr: 2, color: '#1976d2' }} />
                      <ListItemText 
                        primary="Website" 
                        secondary={
                          <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">
                            {user.website}
                          </a>
                        } 
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {userPosts.length > 0 && (
            <>
              <Divider sx={{ my: 3 }} />
              <Typography variant="h6" gutterBottom>
                Recent Posts
              </Typography>
              <List>
                {userPosts.map((post) => (
                  <ListItem key={post.id} divider>
                    <ListItemText
                      primary={
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                          {post.title}
                        </Typography>
                      }
                      secondary={post.body}
                    />
                  </ListItem>
                ))}
              </List>
            </>
          )}

          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
            <Button variant="contained" onClick={handleGoBack}>
              Back to User List
            </Button>
          </Box>
        </Paper>
      </Container>
    </>
  );
};

export default DetailPage;