import DashboardLayout from "@/components/layout/DashboardLayout";
import Slider from "react-slick";

const tabsData = [
  {
    id: 1,
    bgColor: "bg-cardColors-bg13",
    textColor: "text-cardColors-text13",
    content: "With supporting text below as a natural lead-in to additional content.",
    imgSrc: "../../images/recruiting-professionals.jpg",
  },
  {
    id: 2,
    bgColor: "bg-cardColors-bg14",
    textColor: "text-cardColors-text14",
    content: "With supporting text below as a natural lead-in to additional content.",
    imgSrc: "../../images/recruiting-professionals.jpg",
  },
  {
    id: 3,
    bgColor: "bg-cardColors-bg15",
    textColor: "text-cardColors-text15",
    content: "With supporting text below as a natural lead-in to additional content.",
    imgSrc: "../../images/recruiting-professionals.jpg",
  },
  {
    id: 4,
    bgColor: "bg-cardColors-bg16",
    textColor: "text-cardColors-text16",
    content: "With supporting text below as a natural lead-in to additional content.",
    imgSrc: "../../images/recruiting-professionals.jpg",
  },
];

export default function HowYouTakeDecisions() {
  const settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 3000,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    centerMode: false,
    centerPadding: "40px",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          centerMode: true,
          centerPadding: "30px",
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: "20px",
        },
      },
    ],
  };

  return (
    <DashboardLayout>
      <style>
        {`
          .slick-prev:before, .slick-next:before {
            font-family: 'slick';
            font-size: 30px;
            line-height: 1;
            opacity: 0.75;
            color: #464646;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }
        `}
      </style>
      <div className="p-6 space-y-8">
        <h1 className="text-3xl font-bold mb-6">How You Take Decisions</h1>
        <p className="text-muted-foreground mb-10" style={{ marginTop: '-15px' }}>
          Here is the summary of how you take decisions
        </p>

        <Slider {...settings} className="!px-6">
          {tabsData.map(({ id, bgColor, textColor, content, imgSrc }) => (
            <div key={id} className="px-4">
              <div className={`p-6 rounded-xl shadow-md flex flex-col items-center ${bgColor}`} >
                <div className="mb-4 bg-white rounded-lg shadow-sm">
                  <img src={imgSrc} alt="Tab Image" className="w-24 h-24 object-contain" />
                </div>
                <p className={`text-center font-semibold ${textColor}`}>{content}</p>
              </div>
            </div>
          ))}
        </Slider>

      </div>
    </DashboardLayout>
  );
}