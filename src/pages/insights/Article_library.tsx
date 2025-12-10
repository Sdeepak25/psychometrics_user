import DashboardLayout from "@/components/layout/DashboardLayout";
import { Link } from "react-router-dom";

const articles = [
  {
    id: 1,
    title: "The future of digital marketing is different than you think",
    url: "",
    image: "https://d3r1n63lgudqj5.cloudfront.net/wp-content/uploads/2021/10/Screen-Shot-2021-09-30-at-9.48.15-AM-1024x600.png",
  },
  {
    id: 2,
    title: "Exam-Express: The Best Online Assessment Tool for Your Success",
    url: "https://exam-express.com/Exam-Express-The-Best-Online-Assessment-Tool-for-Your-Success.html",
    image: "https://exam-express.com/assets/img/blog/blog-1.png",
  },
  {
    id: 3,
    title: "How Online Exams Are a Vital Tool for Any Organization",
    url: "https://exam-express.com/How-Online-Exams-Are-a-Vital-Tool-for-Any-Organization.html",
    image: "https://exam-express.com/assets/img/blog/blog-2.png",
  },
  {
    id: 4,
    title: "How Online Test Platforms Help Coaching Institutions in Managing Assessment and Quick Evaluation",
    url: "https://exam-express.com/How-Online-Test-Platforms-Help-Coaching-Institutions-in-Managing-Assessment-and-Quick-Evaluation.html",
    image: "https://exam-express.com/assets/img/blog/1.jpg",
  },
  {
    id: 5,
    title: "Careers in Animation",
    url: "",
    image: "../images/psychometric-test.jpg",
  },
  {
    id: 6,
    title: "A Deep Dive into the Present and Future of Animation",
    url: "",
    image: "../images/login.png",
  },
];

export default function ArticleLibrary() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-semibold text-gray-900">Magazines</h1>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link to={article.url} target="__blank">
              <div key={article.id} className="cursor-pointer group" >
                <div className="w-full h-48 rounded-xl overflow-hidden shadow-md">
                  <img src={article.image} alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-800">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
