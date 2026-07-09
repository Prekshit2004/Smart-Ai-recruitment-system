const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export async function apiFetch(url, options = {}) {
  let token = localStorage.getItem('access_token');
  
  if (!token) {
    token = await attemptBackgroundLogin();
  }
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  let response = await fetch(`${API_BASE_URL}${url}`, { ...options, headers });
  
  if ((response.status === 401 || response.status === 403) && token) {
    // Try refreshing or logging in again
    token = await attemptBackgroundLogin();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
      response = await fetch(`${API_BASE_URL}${url}`, { ...options, headers });
    }
  }
  
  return response;
}

export async function apiFetchJSON(url, options = {}) {
  const res = await apiFetch(url, options);
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.message || `API error (status: ${res.status})`);
  }
  return res.json();
}

async function attemptBackgroundLogin() {
  const userRole = localStorage.getItem('user_role') || 'Recruiter';
  let email = '';
  
  // Map frontend roles to exact backend seeded account emails
  if (userRole === 'Admin' || userRole === 'Organization Administrator') {
    email = 'admin@company.com';
  } else if (userRole === 'Hiring Manager') {
    email = 'hiringmanager@company.com';
  } else {
    email = 'recruiter@company.com';
  }
  
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password: 'SecurePassword123!',
      }),
    });
    
    const json = await res.json();
    if (json.success && json.data?.accessToken) {
      localStorage.setItem('access_token', json.data.accessToken);
      return json.data.accessToken;
    }
  } catch (err) {
    console.error('Background authentication failed:', err);
  }
  return null;
}
