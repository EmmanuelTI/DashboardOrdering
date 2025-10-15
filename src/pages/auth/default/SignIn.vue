<script>
import authImage from '@/assets/img/auth/image.png'
import axios from 'axios'

export default {
  data() {
    return {
      email: '',
      password: '',
      authImage
    }
  },
  methods: {
    async handleLogin(e) {
      e.preventDefault()
      try {
        const response = await axios.post('http://localhost:8081/api/v1/Auth/login', {
          identificador: this.email,
          contrasenaUsuario: this.password
        })

        const { token, username, roleId, expiresAt } = response.data

        localStorage.setItem('token', token)
        localStorage.setItem('username', username)
        localStorage.setItem('roleId', roleId)
        localStorage.setItem('expiresAt', new Date(expiresAt).getTime())

        this.$router.push('/dashboard')
      } catch (error) {
        console.error('Error de login:', error.response?.data || error.message)
        alert('Credenciales inválidas o error de conexión')
      }
    }
  }
}
</script>

<template>
  <section class="login-content">
    <div class="row full-height bg-white align-center">
      <div class="col-md-6">
        <div class="row justify-center">
          <div class="col-md-10">
            <div class="auth-card">
              <router-link to="/dashboard" class="brand-link">
                <div class="brand-logo"></div>
                <h4 class="logo-title">Company Emma</h4>
              </router-link>
              <h2 class="text-center">Sign In</h2>
              <p class="text-center">Login to stay connected.</p>
              <form @submit="handleLogin">
                <div class="form-group">
                  <label for="email">Email</label>
                  <input type="email" id="email" v-model="email" required />
                </div>
                <div class="form-group">
                  <label for="password">Password</label>
                  <input type="password" id="password" v-model="password" required />
                </div>
                <div class="form-options">
                  <label class="checkbox">
                    <input type="checkbox" />
                    Remember Me
                  </label>
                  <a href="/auth/reset-password">Forgot Password?</a>
                </div>
                <div class="form-actions">
                  <button type="submit">Sign In</button>
                </div>
                <p class="text-center">or sign in with other accounts?</p>
                <div class="social-icons">
                  <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="fb" /></a>
                  <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg" alt="li" /></a>
                </div>
                <p class="text-center">
                  Don’t have an account?
                  <a href="/auth/register">Click here to sign up.</a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6 image-side">
        <img :src="authImage" alt="auth" />
      </div>
    </div>
  </section>
</template>


<style scoped lang="scss">
.login-content {
  .row {
    display: flex;
    flex-wrap: wrap;
  }

  .full-height {
    height: 100vh;
  }

  .align-center {
    align-items: center;
  }

  .col-md-6 {
    width: 100%;
    max-width: 50%;
    padding: 2rem;
    box-sizing: border-box;
  }

  .justify-center {
    justify-content: center;
  }

  .auth-card {
    background: transparent;
    box-shadow: none;
    padding: 2rem;
    border-radius: 8px;
  }

  .brand-link {
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
    color: #3b8aff;
    text-decoration: none;
  }

  .logo-title {
    margin-left: 1rem;
    font-weight: bold;
  }

  .form-group {
    margin-bottom: 1rem;

    label {
      display: block;
      margin-bottom: 0.5rem;
    }

    input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
  }

  .form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;

    .checkbox {
      display: flex;
      align-items: center;

      input {
        margin-right: 0.5rem;
      }
    }

    a {
      font-size: 0.9rem;
      color: #3b8aff;
    }
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-bottom: 1rem;

    button {
      padding: 0.75rem 2rem;
      background-color: #3b8aff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
  }

  .social-icons {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1rem;

    img {
      width: 32px;
      height: 32px;
    }
  }

  .image-side {
    display: none;

    @media (min-width: 768px) {
      display: block;
      padding: 0;
      height: 100vh;
      overflow: hidden;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
    }
  }
}
</style>