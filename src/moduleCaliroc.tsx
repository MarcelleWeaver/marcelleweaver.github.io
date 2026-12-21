import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ColumnsPhotoAlbum, RowsPhotoAlbum } from "react-photo-album";

import "react-photo-album/rows.css";
// import optional lightbox plugins
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { useState } from "react";

function ModuleCaliroc() {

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
    {/* <h4>threefold pamphlet</h4> */}
    <p>This pamphlet was part of a push to have owners of manufactured home parks sell their land to a resident cooperative.</p>
    </div>
    )
}

const photos = [
{src: Inside , width:3300, height:2550, alt: 'Inside of Threefold Flier'},
{src: Outside, width:3300, height:2550, alt: 'Outisde of Threefold Flier'},
]

const photos2 = [
// {src: DefaultWide , width:2550, height:1950, alt: 'painting of DefaultWide'},
]

import Inside  from './design/caliRoc1.png';

import Outside  from './design/caliRoc2.png';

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


export default ModuleCaliroc;














function FooterTemplate() {
    return(
        <p className="asdas" >footer</p>
    )

}