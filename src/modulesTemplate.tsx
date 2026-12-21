import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ColumnsPhotoAlbum, RowsPhotoAlbum } from "react-photo-album";

import "react-photo-album/rows.css";
// import optional lightbox plugins
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { useState } from "react";

function ModuleTemplate() {

    return(
    <div className="moduleTemplate">
    <ContentTemplate />   
    </div>
    )
}

function ContentTemplate() {
     
    return(
    <div className="contentTemplate" >
    <ImagesTemplate />
    <TextTemplate/>
    </div>
    ) 
}

function TextTemplate() {
    return(
    <div className="textTemplate">
    {/* <h4>logo</h4> */}
    <p>This design was created for and won the UC Davis Film Fest Logo Contest. This design incorporates the cow as the mascot of UC Davis, but also tries to capture the free and experimental nature of student film with the rough shape and the stencil font.
    </p>
   
    </div>
    )
}

const photos = [
{src: DefaultWide , width:2550, height:1950, alt: 'painting of DefaultWide'},
{src: VerticalDark , width:799, height:1325, alt: 'painting of VerticalDark'},
]

const photos2 = [
{src: DefaultWide , width:2550, height:1950, alt: 'painting of DefaultWide'},
]

import DefaultWide  from './design/DefaultWide.png';

import VerticalDark  from './design/VerticalDark.png';

function ImagesTemplate() {

    const [index, setIndex] = useState(-1);
        
    return (
    <div className="imagesTemplate">
    <RowsPhotoAlbum  
      photos={photos}
      spacing={5} 
      targetRowHeight={300}
      

      onClick={({ index }) => setIndex(index)} />

    <Lightbox
      styles={{ container: { backgroundColor: "rgba(255, 255, 255, .8)" } }}
      slides={photos}
      open={index >= 0}
      index={index}
      close={() => setIndex(-1)}
      />

  
    </div>
    )
}


export default ModuleTemplate;











function ImagesTemplateSecondary() {
const [index, setIndex] = useState(-1);
        
    return (
    <div className="imagesTemplateSecondary">
    <RowsPhotoAlbum  
      photos={photos2}
      spacing={5} 
      targetRowHeight={300}
      

      onClick={({ index }) => setIndex(index)} />

    <Lightbox
      styles={{ container: { backgroundColor: "rgba(255, 255, 255, .8)" } }}
      slides={photos2}
      open={index >= 0}
      index={index}
      close={() => setIndex(-1)}
      />

  
    </div>
    )    
}



function FooterTemplate() {
    return(
        <p className="asdas" >footer</p>
    )

}