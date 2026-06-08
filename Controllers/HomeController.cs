using Microsoft.AspNetCore.Mvc;
using BBSPreview.Models;
using BBSPreview.ViewModels;

namespace BBSPreview.Controllers
{
    public class HomeController : Controller
    {
        private static readonly List<Car> _cars = new()
        {
            new Car { Id = "passat",      DisplayName = "Passat b5" },
            new Car { Id = "octavia",     DisplayName = "Skoda Octavia" },
            new Car { Id = "cls63",       DisplayName = "cls 63 AMG" },
            new Car { Id = "corvette_c7", DisplayName = "Corvette C7" },
            new Car { Id = "challenger",  DisplayName = "Dodge Challenger" },
        };

        private static readonly List<Wheel> _wheels = new()
        {
            new Wheel { Id = "default",  DisplayName = "Стандарт",  Description = "Оригінальні диски" },
            new Wheel { Id = "bbs_rs",   DisplayName = "BBS RS",    Description = "Класична багатоспицева" },
            new Wheel { Id = "bbs_chr",  DisplayName = "BBS CH-R",  Description = "Кований монолітний" },
            new Wheel { Id = "bbs_fir",  DisplayName = "BBS FI-R",  Description = "Гоночна серія" },
            new Wheel { Id = "bbs_ccr",  DisplayName = "BBS CC-R",  Description = "Карбоновий центр" },
        };

        public IActionResult Index(string car = "", string wheel = "default")
        {
            var vm = new CarPreviewViewModel
            {
                Cars = _cars,
                Wheels = _wheels,
                SelectedCar = car,
                SelectedWheel = wheel
            };
            return View(vm);
        }

        [HttpGet]
        public IActionResult GetImagePath(string car, string wheel)
        {
            return Json(new
            {
                imagePath = $"/images/{car}_{wheel}.png",
                fallbackPath = $"/images/{car}_default.png"
            });
        }
    }
}
