using Microsoft.AspNetCore.Mvc;
using InternAuthenticationApi.Models;
using System.Linq;
using Microsoft.AspNetCore.Identity.Data;

namespace InternAuthenticationApi.Controllers
{
    [ApiController]
    [Route("Api/[Controller]")]

    public class AuthController : ControllerBase
    {
        private static readonly List<User> Users = new();

//      registration/signup Api

        [HttpPost("Signup")]
        public IActionResult Signup([FromBody] SignupRequest request)
        {
            if(
                string.IsNullOrWhiteSpace(request.Name)||
                string.IsNullOrWhiteSpace(request.Email)||
                string.IsNullOrWhiteSpace(request.Password)
            )
            {
                return BadRequest( new { message= " Name, Email and Password are required"});
            }

            var existinguser = Users.FirstOrDefault( u=> u.Email == request.Email);
            if(existinguser != null)
            {
                return Conflict( new {message = "user with this email already exist"});

            }

            var newUser = new User
            {
                Name = request.Name,
                Email = request.Email,
                Password = request.Password
            };

            Users.Add(newUser);
              return StatusCode(201, new { message = "User registered successfully." }); 
        }

    //  Login Api

        [HttpPost("login")]
        public IActionResult Login([FromBody]  LoginRequest request)
        {
            if(
                string.IsNullOrWhiteSpace(request.Email)||
                string.IsNullOrWhiteSpace(request.Password)
            )
            {
                return BadRequest( new {message = " email and password are required"});
            }

            var user = Users.FirstOrDefault(u => u.Email== request.Email);
            if (user== null)
            {
                return Unauthorized(new { message = "Invalid email or password." });
            }
           if (user.Password != request.Password)

            {
         return Unauthorized(new { message = "Invalid email or password." });
            }

            

             return Ok(new { 
        message = "Login successful.", 
        user = new { name = user.Name, email = user.Email } 
    });
        }

       
    }
}