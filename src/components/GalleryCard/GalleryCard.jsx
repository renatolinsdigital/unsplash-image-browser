import { unstable_registerNextDomDrop as registerNextDomDrop } from 'polotno/config';
import React, { useState } from 'react';
import { ReactComponent as BinImage } from '../../../../assets/images/svg/bin.svg';
import { ReactComponent as EditImage } from '../../../../assets/images/svg/edit.svg';

function GalleryCard({ galleryItem, onClick, onDragDrop, onDeleteClick, onEditClick, imgClass }) {
  const [showDeleteButton, setShowDeleteButton] = useState(false);
  const [showEditButton, setShowEditButton] = useState(false);

  const setIsShown = (toShow) => {
    if (onDeleteClick) {
      setShowDeleteButton(toShow);
    }
    if (onEditClick) {
      setShowEditButton(toShow);
    }
  }

  return (
    <div onClick={onClick}
         onMouseEnter={() => setIsShown(true)}
         onMouseLeave={() => setIsShown(false)}
         onDragStart={ () => {
           registerNextDomDrop(( pos, element ) => {
             onDragDrop(galleryItem.url, pos, element);
           });
         }}
         draggable={true}
         className="mt-6 text-gray-600 relative">
      <div className="absolute right-2 top-10 flex flex-row space-x-2">
        { showDeleteButton &&
          <div className="rounded h-7 w-7 text-center bg-white border border-gray-300">
            <BinImage className="text-gray-500 h-5 cursor-pointer pt-1 ml-auto mr-auto"
                      onClick={ onDeleteClick }>
            </BinImage>
          </div>
        }
        { showEditButton &&
          <div className="rounded h-7 w-7 text-center bg-white border border-gray-300">
            <EditImage className="text-gray-500 h-6 cursor-pointer ml-auto mr-auto"
                       onClick={ onEditClick }>
            </EditImage>
          </div>
        }
      </div>
      <div className="text-sm font-bold h-6 mt-1 truncate">{ galleryItem.name }</div>
      <img className={`mt-1 h-40 w-40 rounded object-cover ${imgClass}`} src={ galleryItem.url }></img>
    </div>
  );

};

export default GalleryCard;
