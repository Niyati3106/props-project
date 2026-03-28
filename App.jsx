import Card from './components/Card'



const App = () => {

  const jobs = [
  {
    brandlogo: "https://cdn.pixabay.com/photo/2015/12/11/11/43/google-1088004_1280.png",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
    company: "Amazon",
    datePosted: "2 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://pngimg.com/uploads/meta/meta_PNG4.png",
    company: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Remote"
  },
  {
    brandlogo: "https://logospng.org/download/apple/logo-apple-2048.png",
    company: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "California, USA"
  },
  {
    brandlogo: "https://vignette2.wikia.nocookie.net/logopedia/images/b/b2/NetflixIcon2016.jpg/revision/latest/scale-to-width-down/2000?cb=20160620223003",
    company: "Netflix",
    datePosted: "10 days ago",
    post: "UI/UX Designer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Remote"
  },
  {
    brandlogo: "https://tse3.mm.bing.net/th/id/OIP.7IgX6OczyQrC3djWBE8xnwHaHa?pid=Api&P=0&h=180",
    company: "Microsoft",
    datePosted: "6 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Noida, India"
  },
  {
    brandlogo: "https://1000logos.net/wp-content/uploads/2018/02/Logo-Tesla.jpg",
    company: "Tesla",
    datePosted: "2 days ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Austin, USA"
  },
  {
    brandlogo: "https://www.adobe.com/content/dam/dx-dc/us/en/acrobat/acrobat_prodc_appicon_noshadow_1024.png.img.png",
    company: "Adobe",
    datePosted: "3 weeks ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$52/hr",
    location: "Noida, India"
  },
  {
    brandlogo: "https://cdn.branch.io/branch-assets/1586032766114-og_image.png",
    company: "Uber",
    datePosted: "8 days ago",
    post: "Data Analyst",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://www.seekpng.com/png/full/957-9571167_airbnb-png.png",
    company: "Airbnb",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$68/hr",
    location: "Remote"
  }
];
  console.log(jobs);
  

  return (
    <div className='parent'>
      {jobs.map(function(elem, idx){
        console.log(idx)
        return (
          <div key={idx}>
            <Card company={elem.company} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} brandLogo={elem.brandlogo} location={elem.location} />
          </div>
        )
      })}
    </div>
  )
}

export default App