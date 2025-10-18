import React from 'react';
import './Blog.css';
import image1 from '../images/013.jpg';
import image2 from '../images/images (9).jpg';
import image3 from '../images/images (10).jpg';
import image4 from '../images/v880_6467425247_0ec33593fe_z.jpg';
import map from '../images/tiles (1).png';


function Blog() {
  return (
    
    <div className="Blog">
        Фотоотчеты с наших мероприятий
        <div className="gallery">
          <div className="gallery-item">
            <img src={image1} alt="Event 1" />
          </div>
          <div className="gallery-item">
            <img src={image2} alt="Event 2" />
          </div>
          <div className="gallery-item">
            <img src={image3} alt="Event 3" />
          </div>
           <div className="gallery-item">
            <img src={image4} alt="Event 3" />
          </div>
        </div>
         <div className="map">
            <img
              src={map}
              arc="Map"
              width="400"
                height="400"
            ></img>
         </div>
    </div>

   
  );
}

export default Blog;