## Mở khối dữ liệu NIfTI

Chọn **Mở tệp NIfTI** hoặc thả tệp `.nii` hay `.nii.gz` vào trình xem. Công cụ đọc một khối dữ liệu NIfTI-1 hoặc NIfTI-2 ba chiều ngay trong trình duyệt. Chọn **Thử mẫu não** để khám phá mẫu não MNI152 đã giảm độ phân giải. [Nguồn mẫu MNI152](https://github.com/niivue/niivue-demo-images)

## Duyệt lát cắt theo ba hướng

Dùng **Chế độ xem lát cắt** để hiển thị cả ba mặt phẳng hoặc tập trung vào một mặt phẳng. **Axial** hiển thị các lát cắt từ dưới lên trên, **Coronal** từ sau ra trước và **Sagittal** từ trái sang phải. Kéo thanh trượt hoặc nhấp vào ảnh để di chuyển dấu chữ thập. Bạn cũng có thể đưa tiêu điểm vào thanh trượt và dùng các phím mũi tên. Nếu tệp không xác định hướng giải phẫu, trình xem hiển thị các trục bằng số.

## Đọc kích thước và khoảng cách voxel

**Kích thước** cho biết số voxel dọc theo mỗi trục theo thứ tự trong tệp. **Khoảng cách voxel** cho biết khoảng cách giữa tâm các voxel liền kề trên cùng các trục đó, theo đơn vị được xác định trong tiêu đề. Khoảng cách có thể khác nhau giữa các trục. Các mặt phẳng giải phẫu hiển thị sử dụng phép biến đổi không gian của tệp, nên số lát cắt của chúng có thể theo thứ tự trục khác. [Tài liệu tham khảo tiêu đề NIfTI](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)
