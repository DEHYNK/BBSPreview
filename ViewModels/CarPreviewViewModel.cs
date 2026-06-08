using BBSPreview.Models;

namespace BBSPreview.ViewModels
{
    public class CarPreviewViewModel
    {
        public List<Car> Cars { get; set; } = new();
        public List<Wheel> Wheels { get; set; } = new();
        public string SelectedCar { get; set; } = string.Empty;
        public string SelectedWheel { get; set; } = "default";
        public string CurrentImagePath => $"/images/{SelectedCar}_{SelectedWheel}.png";
        public string DefaultImagePath => $"/images/{SelectedCar}_default.png";
    }
}
