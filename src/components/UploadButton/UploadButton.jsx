import { ReactComponent as UploadIcon } from '../../../../assets/images/svg/upload.svg';

function UploadButton({ onClick, children }) {

  const iconStyles = 'ml-24 mr-4 h-4';
  const containerStyles = `rounded text-white w-full flex-row flex h-10\
  text-center text-sm cursor-pointer bg-brand-secondary pb-2 pt-3 font-semibold`;

  return (
    <div className={containerStyles}
      onClick={onClick}>
      <UploadIcon className={iconStyles}></UploadIcon>
      {children}
    </div>
  );

};

export default UploadButton;
