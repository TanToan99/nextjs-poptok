'use client'

import { useState } from 'react'
import React from 'react'
import { DesignIcon, PolicyDesignIcon, PolicyIcon } from '../../components/social-icons/icons'
import PricingPage from '../../components/pricing'

const TermsOfService = () => {
  const [activeTab, setActiveTab] = useState(0)
  const tabs = [{ name: 'Điều Khoản Dịch Vụ' }, { name: 'Chính Sách Thuê Design' }]
  return (
    <>
      <section className="mt-24 w-screen ">
        <div className="container mx-auto rounded-xl bg-white px-4 dark:bg-zinc-900">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`flex w-full flex-col items-center justify-center gap-2 py-3 text-sm font-medium transition-all duration-200 sm:flex-row ${
                  activeTab === index
                    ? 'border-b-2 border-blue-500 text-poptok-500'
                    : 'text-gray-500 hover:text-poptok-500'
                }`}
                onClick={() => setActiveTab(index)}
              >
                {index === 0 && (
                  <PolicyIcon
                    className={`${
                      activeTab === index
                        ? 'stroke-blue-500'
                        : 'stroke-gray-500 hover:stroke-blue-500'
                    }`}
                  />
                )}

                {index === 1 && (
                  <PolicyDesignIcon
                    className={`${
                      activeTab === index
                        ? 'stroke-blue-500'
                        : 'stroke-gray-500 hover:stroke-blue-500'
                    }`}
                  />
                )}

                <span className="sm:items-center">{tab.name}</span>
              </button>
            ))}
          </div>
          <div className="mt-4">
            {/* Nội dung tab */}
            {activeTab === 0 && (
              <section className="container space-y-6 py-8 dark:bg-transparent md:py-12 lg:py-10">
                <div className="mx-auto max-w-4xl">
                  <h1 className="mb-6 text-center text-5xl font-bold">
                    Điều Khoản Sử Dụng Dịch Vụ
                  </h1>
                  <p className="text-center text-xs">
                    <em>Có hiệu lực từ </em>
                    <em className="font-bold text-poptok-500">1 tháng 10, 2024</em>
                  </p>
                  <p className="my-4 font-bold">
                    Chào mừng bạn đến với POPTOK! Những Điều Khoản Dịch Vụ này ("Điều Khoản") quản
                    lý việc bạn truy cập và sử dụng trang web, ứng dụng, và dịch vụ của chúng tôi
                    (gọi chung là "Dịch Vụ"). Bằng cách truy cập hoặc sử dụng Dịch Vụ, bạn đồng ý
                    với những Điều Khoản này. Nếu bạn không đồng ý với những Điều Khoản này, vui
                    lòng không sử dụng Dịch Vụ của chúng tôi.
                  </p>
                </div>
                <hr />
                <div className="mx-auto max-w-4xl">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">1. Chấp Nhận Điều Khoản</h2>
                  <p className="mb-4">
                    Bằng cách sử dụng Dịch Vụ của chúng tôi, bạn xác nhận rằng bạn ít nhất 18 tuổi
                    và có khả năng pháp lý để ký kết một hợp đồng ràng buộc.
                  </p>

                  <h2 className="mb-2 mt-6 text-2xl font-semibold">2. Thay Đổi Điều Khoản</h2>
                  <p className="mb-4">
                    Chúng tôi có thể cập nhật những Điều Khoản này từ thời gian này sang thời gian
                    khác. Chúng tôi sẽ thông báo cho bạn về bất kỳ thay đổi nào bằng cách đăng tải
                    những Điều Khoản mới trên trang này. Bạn được khuyên nên xem xét những Điều
                    Khoản này định kỳ. Việc bạn tiếp tục sử dụng Dịch Vụ sau khi có thay đổi sẽ coi
                    như bạn chấp nhận những Điều Khoản mới.
                  </p>

                  <h2 className="mb-2 mt-6 text-2xl font-semibold">3. Tài Khoản Người Dùng</h2>
                  <p className="mb-4">
                    Để truy cập một số tính năng nhất định của Dịch Vụ, bạn có thể cần tạo một tài
                    khoản. Bạn đồng ý cung cấp thông tin chính xác, hiện tại và đầy đủ trong quá
                    trình đăng ký và cập nhật thông tin đó để giữ cho nó chính xác, hiện tại và đầy
                    đủ.
                  </p>
                  <h3 className="mt-4 font-semibold">3.1 Bảo Mật Tài Khoản</h3>
                  <p className="mb-4">
                    Bạn có trách nhiệm bảo vệ tài khoản của mình và hoàn toàn chịu trách nhiệm cho
                    tất cả các hoạt động xảy ra dưới tài khoản của bạn. Bạn đồng ý thông báo cho
                    chúng tôi ngay lập tức về bất kỳ việc sử dụng trái phép nào của tài khoản bạn
                    hoặc bất kỳ vi phạm bảo mật nào khác.
                  </p>

                  <h2 className="mb-2 mt-6 text-2xl font-semibold">4. Hành Vi Người Dùng</h2>
                  <p className="mb-4">
                    Bạn đồng ý không tham gia vào bất kỳ hoạt động bị cấm nào sau đây:
                  </p>
                  <ul className="list-inside list-disc">
                    <li>Sử dụng Dịch Vụ cho bất kỳ mục đích bất hợp pháp nào.</li>
                    <li>Giả mạo bất kỳ người nào hoặc thực thể nào.</li>
                    <li>Truyền tải bất kỳ phần mềm độc hại, virus, hoặc mã độc hại nào.</li>
                    <li>
                      Can thiệp hoặc gây rối với Dịch Vụ hoặc các máy chủ hoặc mạng kết nối với Dịch
                      Vụ.
                    </li>
                  </ul>

                  <h2 className="mb-2 mt-6 text-2xl font-semibold">5. Quyền Sở Hữu Trí Tuệ</h2>
                  <p className="mb-4">
                    Tất cả nội dung, thương hiệu, và các quyền sở hữu trí tuệ khác trong Dịch Vụ đều
                    thuộc về POPTOK hoặc các nhà cấp phép của chúng tôi. Bạn không được sử dụng, sao
                    chép, hoặc phân phối bất kỳ nội dung nào từ Dịch Vụ mà không có sự cho phép bằng
                    văn bản của chúng tôi.
                  </p>

                  <h2 className="mb-2 mt-6 text-2xl font-semibold">6. Liên Kết của Bên Thứ Ba</h2>
                  <p className="mb-4">
                    Dịch Vụ của chúng tôi có thể chứa các liên kết đến các trang web hoặc dịch vụ
                    của bên thứ ba không thuộc quyền sở hữu hoặc kiểm soát của POPTOK. Chúng tôi
                    không kiểm soát và không chịu trách nhiệm về nội dung, chính sách quyền riêng
                    tư, hoặc thực tiễn của bất kỳ trang web hoặc dịch vụ bên thứ ba nào.
                  </p>

                  <h2 className="mb-2 mt-6 text-2xl font-semibold">7. Miễn Trừ Trách Nhiệm</h2>
                  <p className="mb-4">
                    Dịch Vụ được cung cấp trên cơ sở "như hiện có" và "như có sẵn". POPTOK không đưa
                    ra bất kỳ tuyên bố hoặc đảm bảo nào, rõ ràng hoặc ngụ ý, liên quan đến hoạt động
                    của Dịch Vụ, độ chính xác hoặc tính đầy đủ của bất kỳ nội dung nào, hoặc độ tin
                    cậy của bất kỳ dịch vụ hoặc sản phẩm nào thu được thông qua Dịch Vụ.
                  </p>

                  <h2 className="mb-2 mt-6 text-2xl font-semibold">8. Giới Hạn Trách Nhiệm</h2>
                  <p className="mb-4">
                    Trong phạm vi tối đa được pháp luật cho phép, POPTOK sẽ không chịu trách nhiệm
                    về bất kỳ thiệt hại gián tiếp, ngẫu nhiên, đặc biệt, hệ quả, hoặc trừng phạt
                    nào, bao gồm nhưng không giới hạn đến mất lợi nhuận, dữ liệu, hoặc sử dụng, phát
                    sinh từ hoặc liên quan đến việc bạn sử dụng Dịch Vụ.
                  </p>

                  <h2 className="mb-2 mt-6 text-2xl font-semibold">9. Luật Điều Chỉnh</h2>
                  <p className="mb-4">
                    Những Điều Khoản này sẽ được điều chỉnh và giải thích theo luật pháp của Việt
                    Nam và US, mà không xem xét đến các nguyên tắc xung đột của luật pháp.
                  </p>

                  <h2 className="mb-2 mt-6 text-2xl font-semibold">10. Thông Tin Liên Hệ</h2>
                  <p>
                    Nếu bạn có bất kỳ câu hỏi nào về những Điều Khoản này, vui lòng liên hệ với
                    chúng tôi
                  </p>
                </div>
              </section>
            )}
            {activeTab === 1 && (
              <section className="container space-y-6 py-8 dark:bg-transparent md:py-12 lg:py-10">
                <div className="mx-auto max-w-4xl">
                  <h1 className="mb-6 text-center text-5xl font-bold">Chính Sách Thuê Design</h1>
                  <p className="text-center text-xs">
                    <em>Có hiệu lực từ </em>
                    <em className="font-bold text-poptok-500">1 tháng 10, 2024</em>
                  </p>

                  <p className="my-4 font-bold">
                    Khi tin tưởng lựa chọn dịch vụ thiết kế từ POPTOK, bạn đã trao gửi niềm tin vào
                    hệ thống của chúng tôi. Chúng tôi trân trọng sự tin tưởng này và cam kết xây
                    dựng một môi trường làm việc chuyên nghiệp, minh bạch, đảm bảo quyền lợi tối ưu
                    cho cả khách hàng và đội ngũ thiết kế, đồng thời duy trì chất lượng dịch vụ ở
                    mức cao nhất.
                  </p>
                </div>
                <hr />
                <div className="mx-auto max-w-4xl">
                  <div className="section">
                    <h2 className="mb-2 mt-6 text-2xl font-semibold">
                      1. Điều Kiện Sử Dụng Dịch Vụ
                    </h2>
                    <p>
                      Khi sử dụng dịch vụ của POPTOK, bạn xác nhận đã đủ 18 tuổi và có đủ tư cách
                      pháp lý để tham gia hợp đồng. Chính sách này áp dụng cho mọi cá nhân, tổ chức
                      sử dụng dịch vụ thiết kế qua tài khoản POPTOK.
                    </p>
                  </div>

                  <div className="section">
                    <h2 className="mb-2 mt-6 text-2xl font-semibold">
                      2. Chính Sách Quy Trình Xử Lý Đơn Hàng
                    </h2>

                    <h3 className="mb-2 mt-6 text-xl font-semibold">2.1. Thời Gian Làm Việc</h3>
                    <ul className="list-inside list-disc">
                      <li>Ngày thường (T2-T7): 9h00 - 18h00</li>
                      <li>Chủ nhật: 9h00 - 17h00</li>
                      <li>Đơn sau 17h00: Xử lý vào đầu ngày làm việc tiếp theo</li>
                    </ul>

                    <h3 className="mb-1 mt-2 text-xl font-semibold">2.2. Quy Trình Thực Hiện</h3>
                    <h3 className="text-md mb-1 mt-2 font-semibold">
                      Bước 1: Khởi Tạo Đơn (Created)
                    </h3>
                    <p>Khách hàng tạo đơn và cung cấp đầy đủ thông tin.</p>
                    <p>
                      {' '}
                      Hệ thống chỉ chấp nhận các đơn hàng có đầy đủ thông tin và mô tả chi tiết yêu
                      cầu thiết kế. Chúng tôi chỉ tiếp nhận những đơn hàng đáp ứng đủ điều kiện này.
                    </p>

                    <h3 className="text-md mb-1 mt-2 font-semibold">
                      Bước 2: Xác Nhận Và Báo Giá (Confirm)
                    </h3>
                    <p> Hệ thống kiểm tra thông tin đơn hàng và xác nhận giá với khách hàng.</p>
                    <p>Đơn hàng có thể bị hủy trong các trường hợp:</p>

                    <ul className="list-inside list-disc">
                      <li>
                        Thiếu tài liệu nguồn, mô tả không rõ ràng hoặc thông tin không đầy đủ, ……
                      </li>
                      <li>Khách hàng không đồng ý với báo giá hoặc chính sách.</li>
                    </ul>
                    <h3 className="text-md mb-1 mt-2 font-semibold">
                      Bước 3: Chờ Thanh Toán (Waiting Payment)
                    </h3>
                    <p>Khách hàng thực hiện thanh toán theo báo giá đã xác nhận.</p>
                    <p>
                      Sau khi thanh toán được xác nhận, hệ thống tự động kích hoạt quy trình xử lý
                      đơn hàng.
                    </p>
                    <p></p>
                    <h3 className="text-md mb-1 mt-2 font-semibold">
                      Bước 4:Thiết Kế (Processing)
                    </h3>
                    <p>
                      Thời gian xử lý: Trả file trong vòng 3 giờ làm việc sau khi xác nhận đơn hàng.
                      Chỉ áp dụng trong khung giờ làm việc.
                    </p>
                    <p>
                      Trong trường hợp gặp các design phức tạp hoặc yêu cầu cần thêm dữ liệu, hệ
                      thống sẽ thông báo lại với khách hàng và xác nhận thời gian xử lý có thể kéo
                      dài hơn 3 tiếng hoặc hủy đơn hàng và hoàn tiền đơn.
                    </p>
                    <p>File Design sẽ được trả với hình thức sau:</p>

                    <ul className="list-inside list-disc">
                      <li>Được thiết kế đúng mô tả ban đầu.</li>
                      <li>Xuất theo kích thước chuẩn đã được quy định trên hệ thống.</li>
                      <li>
                        File được xuất dưới định dạng file PNG. Nếu có yêu cầu thêm về các định dạng
                        file khác (PSD, AI,....) sẽ yêu cầu phí bổ sung.
                      </li>
                    </ul>

                    <h3 className="text-md mb-1 mt-2 font-semibold">
                      Bước 5: Phản Hồi và Chỉnh Sửa (Feedback)
                    </h3>
                    <p>
                      Khách hàng cần cung cấp phản hồi trong vòng 3 giờ sau khi nhận file. Trong
                      thời gian này, khách hàng cần phải kiểm tra kỹ lại design và đưa ra yêu cầu
                      chỉnh sửa (nếu có).
                    </p>
                    <p>Khách hàng cần kiểm tra kỹ các yếu tố:</p>

                    <ul className="list-inside list-disc">
                      <li>Đúng kích thước</li>
                      <li>Đúng màu sắc</li>
                      <li>Đúng font chữ</li>
                      <li>Các yếu tố design khác</li>
                    </ul>
                    <p>
                      POPTOK sẽ sửa đổi sản phẩm theo yêu cầu của khách hàng (nếu cần), với điều
                      kiện yêu cầu chỉnh sửa nằm trong phạm vi thỏa thuận ban đầu.
                    </p>
                    <p>
                      <strong>LƯU Ý QUAN TRỌNG:</strong> Nếu sau thời hạn 3 giờ mà không nhận được
                      phản hồi, POPTOK sẽ coi như khách hàng đã hài lòng với sản phẩm và không chịu
                      trách nhiệm cho bất kỳ vấn đề nào đối với file design đã trả sau thời gian
                      này.
                    </p>

                    <h3 className="text-md mb-1 mt-2 font-semibold">Bước 6: Hoàn Thành (Done)</h3>
                    <p>Đơn hàng được đánh dấu hoàn thành sau khi:</p>
                    <ul className="list-inside list-disc">
                      <li>Khách hàng xác nhận hoàn tất khi đã hài lòng với sản phẩm cuối cùng.</li>
                      <li>Hoặc đã qua thời gian feedback 3 tiếng mà không có phản hồi.</li>
                      <li>Hệ thống đã chuyển giao đầy đủ file.</li>
                    </ul>
                  </div>

                  <div className="section">
                    <h2 className="mb-2 mt-6 text-2xl font-semibold">3. Quyền Lợi và Nghĩa Vụ</h2>

                    <h3 className="mb-2 mt-6 text-xl font-semibold">
                      3.1. Quyền Lợi của Khách Hàng
                    </h3>
                    <ul className="list-inside list-disc">
                      <li>
                        Được cung cấp dịch vụ đúng với yêu cầu đã mô tả và kích thước chuẩn theo quy
                        định.
                      </li>
                      <li>
                        Được phản hồi và yêu cầu chỉnh sửa trong vòng 3 giờ kể từ khi nhận file.
                      </li>
                      <li>
                        Được thông báo trước về bất kỳ thay đổi nào liên quan đến thời gian xử lý.
                      </li>
                    </ul>

                    <h3 className="mb-2 mt-6 text-xl font-semibold">
                      3.2. Nghĩa Vụ của Khách Hàng
                    </h3>
                    <ul className="list-inside list-disc">
                      <li>
                        Cung cấp thông tin rõ ràng, đầy đủ, bao gồm tài liệu nguồn và mô tả chính
                        xác yêu cầu.
                      </li>
                      <li>
                        Kiểm tra kỹ lưỡng thiết kế trong thời gian quy định để đảm bảo quyền lợi của
                        mình.
                      </li>
                      <li>Thanh toán đầy đủ và đúng thời hạn.</li>
                    </ul>

                    <h3 className="mb-2 mt-6 text-xl font-semibold">
                      3.3. Quyền Lợi của Hệ Thống POPTOK
                    </h3>
                    <ul className="list-inside list-disc">
                      <li>Được quyền từ chối thực hiện đơn hàng không đủ điều kiện.</li>
                      <li>
                        Được quyền điều chỉnh thời gian xử lý trong trường hợp gặp những đơn hàng
                        phức tạp.
                      </li>
                      <li>
                        Không chịu trách nhiệm về bất kỳ khiếu nại nào sau thời gian phản hồi 3 giờ.
                      </li>
                    </ul>

                    <h3 className="mb-2 mt-6 text-xl font-semibold">
                      3.4. Nghĩa Vụ của Doanh Nghiệp POPTOK
                    </h3>
                    <ul className="list-inside list-disc">
                      <li>Đảm bảo thiết kế đúng theo mô tả ban đầu.</li>
                      <li>Giao file đúng thời gian cam kết.</li>
                      <li>Bảo mật tuyệt đối thông tin và dữ liệu của khách hàng.</li>
                    </ul>
                  </div>

                  <div className="section">
                    <h2 className="mb-2 mt-6 text-2xl font-semibold">4. Giới Hạn Trách Nhiệm</h2>
                    <p>
                      Khi tin tưởng sử dụng dịch vụ của POPTOK, chúng tôi luôn nỗ lực mang đến trải
                      nghiệm tốt nhất. Tuy nhiên, trong khuôn khổ cho phép, chúng tôi không thể chịu
                      trách nhiệm cho những thiệt hại gián tiếp hay phát sinh ngoài ý muốn trong quá
                      trình bạn sử dụng dịch vụ, bao gồm các vấn đề về dữ liệu, lợi nhuận hay các
                      tổn thất khác. Chúng tôi mong bạn hiểu và cùng đồng hành với chúng tôi để tạo
                      nên những giá trị tốt đẹp.
                    </p>
                  </div>

                  <div className="section">
                    <h2 className="mb-2 mt-6 text-2xl font-semibold">5. Điều Khoản Bổ Sung</h2>
                    <ul className="list-inside list-disc">
                      <li>POPTOK có quyền từ chối các yêu cầu không phù hợp với quy định.</li>
                      <li>
                        Mọi tranh chấp sẽ được giải quyết dựa trên quy trình và thời gian đã ghi
                        nhận trong hệ thống.
                      </li>
                      <li>Khách hàng đồng ý với toàn bộ điều khoản khi sử dụng dịch vụ.</li>
                    </ul>
                  </div>

                  <div className="section">
                    <h2 className="mb-2 mt-6 text-2xl font-semibold">6. Thông Tin Liên Hệ</h2>
                    <p>
                      Mọi thắc mắc về chính sách, xin vui lòng liên hệ với đội ngũ hỗ trợ của POPTOK
                      để được giải đáp chi tiết.
                    </p>
                  </div>
                </div>
              </section>
            )}
            {activeTab === 2 && (
              <section className="container space-y-6 py-8 dark:bg-transparent md:py-12 lg:py-10">
                <h1 className="mb-6 text-center text-5xl font-bold">
                  Chính Sách Thuê Design Từ Hệ Thống POPTOK
                </h1>
                <p className="text-center text-xs">
                  <em>Có hiệu lực từ ngày 1 tháng 10, 2024</em>
                </p>

                <div className="section">
                  <p>
                    Khi tin tưởng lựa chọn dịch vụ thiết kế từ POPTOK, bạn đã trao gửi niềm tin vào
                    hệ thống của chúng tôi. Chúng tôi trân trọng sự tin tưởng này và cam kết xây
                    dựng một môi trường làm việc chuyên nghiệp, minh bạch, đảm bảo quyền lợi tối ưu
                    cho cả khách hàng và đội ngũ thiết kế, đồng thời duy trì chất lượng dịch vụ ở
                    mức cao nhất.
                  </p>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">1. Điều Kiện Sử Dụng Dịch Vụ</h2>
                  <p>
                    Khi sử dụng dịch vụ của POPTOK, bạn xác nhận đã đủ 18 tuổi và có đủ tư cách pháp
                    lý để tham gia hợp đồng. Chính sách này áp dụng cho mọi cá nhân, tổ chức sử dụng
                    dịch vụ thiết kế qua tài khoản POPTOK.
                  </p>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">
                    2. Chính Sách Quy Trình Xử Lý Đơn Hàng
                  </h2>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">2.1. Thời Gian Làm Việc</h3>
                  <ul>
                    <li>Ngày thường (T2-T7): 9h00 - 18h00</li>
                    <li>Chủ nhật: 9h00 - 17h00</li>
                    <li>Đơn sau 17h00: Xử lý vào đầu ngày làm việc tiếp theo</li>
                  </ul>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">2.2. Quy Trình Thực Hiện</h3>
                  <ol>
                    <li>
                      <strong>Khởi Tạo Đơn (Created):</strong> Khách hàng tạo đơn và cung cấp đầy đủ
                      thông tin. Hệ thống chỉ chấp nhận các đơn hàng có đầy đủ thông tin và mô tả
                      chi tiết yêu cầu thiết kế.
                    </li>

                    <li>
                      <strong>Xác Nhận Và Báo Giá (Confirm):</strong> Hệ thống kiểm tra thông tin
                      đơn hàng và xác nhận giá với khách hàng. Đơn hàng có thể bị hủy trong các
                      trường hợp như thiếu tài liệu nguồn, mô tả không rõ ràng, hoặc khách hàng
                      không đồng ý với báo giá.
                    </li>

                    <li>
                      <strong>Chờ Thanh Toán (Waiting Payment):</strong> Khách hàng thực hiện thanh
                      toán theo báo giá đã xác nhận. Sau khi thanh toán được xác nhận, hệ thống tự
                      động kích hoạt quy trình xử lý đơn hàng.
                    </li>

                    <li>
                      <strong>Thiết Kế (Processing):</strong> Thời gian xử lý thông thường là trong
                      vòng 3 giờ làm việc sau khi xác nhận đơn hàng. Trường hợp yêu cầu phức tạp, hệ
                      thống sẽ thông báo và xác nhận thời gian xử lý bổ sung.
                    </li>

                    <li>
                      <strong>Phản Hồi và Chỉnh Sửa (Feedback):</strong> Khách hàng cần cung cấp
                      phản hồi trong vòng 3 giờ sau khi nhận file. POPTOK sẽ thực hiện chỉnh sửa
                      trong phạm vi yêu cầu ban đầu.
                    </li>

                    <li>
                      <strong>Hoàn Thành (Done):</strong> Đơn hàng được đánh dấu hoàn thành khi
                      khách hàng xác nhận hài lòng hoặc không có phản hồi sau thời gian quy định.
                    </li>
                  </ol>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">3. Quyền Lợi và Nghĩa Vụ</h2>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">3.1. Quyền Lợi của Khách Hàng</h3>
                  <ul>
                    <li>
                      Được cung cấp dịch vụ đúng với yêu cầu đã mô tả và kích thước chuẩn theo quy
                      định.
                    </li>
                    <li>
                      Được phản hồi và yêu cầu chỉnh sửa trong vòng 3 giờ kể từ khi nhận file.
                    </li>
                    <li>
                      Được thông báo trước về bất kỳ thay đổi nào liên quan đến thời gian xử lý.
                    </li>
                  </ul>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">3.2. Nghĩa Vụ của Khách Hàng</h3>
                  <ul>
                    <li>
                      Cung cấp thông tin rõ ràng, đầy đủ, bao gồm tài liệu nguồn và mô tả chính xác
                      yêu cầu.
                    </li>
                    <li>
                      Kiểm tra kỹ lưỡng thiết kế trong thời gian quy định để đảm bảo quyền lợi của
                      mình.
                    </li>
                    <li>Thanh toán đầy đủ và đúng thời hạn.</li>
                  </ul>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">
                    3.3. Quyền Lợi của Hệ Thống POPTOK
                  </h3>
                  <ul>
                    <li>Được quyền từ chối thực hiện đơn hàng không đủ điều kiện.</li>
                    <li>
                      Được quyền điều chỉnh thời gian xử lý trong trường hợp gặp những đơn hàng phức
                      tạp.
                    </li>
                    <li>
                      Không chịu trách nhiệm về bất kỳ khiếu nại nào sau thời gian phản hồi 3 giờ.
                    </li>
                  </ul>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">
                    3.4. Nghĩa Vụ của Doanh Nghiệp POPTOK
                  </h3>
                  <ul>
                    <li>Đảm bảo thiết kế đúng theo mô tả ban đầu.</li>
                    <li>Giao file đúng thời gian cam kết.</li>
                    <li>Bảo mật tuyệt đối thông tin và dữ liệu của khách hàng.</li>
                  </ul>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">4. Giới Hạn Trách Nhiệm</h2>
                  <p>
                    POPTOK không chịu trách nhiệm cho những thiệt hại gián tiếp hay phát sinh ngoài
                    ý muốn trong quá trình bạn sử dụng dịch vụ. Chúng tôi mong bạn hiểu và đồng hành
                    cùng chúng tôi để tạo nên những giá trị tốt đẹp.
                  </p>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">5. Điều Khoản Bổ Sung</h2>
                  <ul>
                    <li>POPTOK có quyền từ chối các yêu cầu không phù hợp với quy định.</li>
                    <li>
                      Mọi tranh chấp sẽ được giải quyết dựa trên quy trình và thời gian đã ghi nhận
                      trong hệ thống.
                    </li>
                    <li>Khách hàng đồng ý với toàn bộ điều khoản khi sử dụng dịch vụ.</li>
                  </ul>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">6. Thông Tin Liên Hệ</h2>
                  <p>
                    Mọi thắc mắc về chính sách, xin vui lòng liên hệ với đội ngũ hỗ trợ của POPTOK
                    để được giải đáp chi tiết.
                  </p>
                </div>
              </section>
            )}
            {activeTab === 3 && (
              <section className="container space-y-6 py-8 dark:bg-transparent md:py-12 lg:py-10">
                <h1 className="mb-6 text-center text-3xl font-bold">
                  Chính Sách Thuê Design Từ Hệ Thống POPTOK
                </h1>
                <p className="text-center text-xs">
                  <em>Có hiệu lực từ ngày 1 tháng 10, 2024</em>
                </p>

                <div className="section">
                  <p>
                    Khi tin tưởng lựa chọn dịch vụ thiết kế từ POPTOK, bạn đã trao gửi niềm tin vào
                    hệ thống của chúng tôi. Chúng tôi trân trọng sự tin tưởng này và cam kết xây
                    dựng một môi trường làm việc chuyên nghiệp, minh bạch, đảm bảo quyền lợi tối ưu
                    cho cả khách hàng và đội ngũ thiết kế, đồng thời duy trì chất lượng dịch vụ ở
                    mức cao nhất.
                  </p>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">1. Điều Kiện Sử Dụng Dịch Vụ</h2>
                  <p>
                    Khi sử dụng dịch vụ của POPTOK, bạn xác nhận đã đủ 18 tuổi và có đủ tư cách pháp
                    lý để tham gia hợp đồng. Chính sách này áp dụng cho mọi cá nhân, tổ chức sử dụng
                    dịch vụ thiết kế qua tài khoản POPTOK.
                  </p>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">
                    2. Chính Sách Quy Trình Xử Lý Đơn Hàng
                  </h2>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">2.1. Thời Gian Làm Việc</h3>
                  <ul>
                    <li>Ngày thường (T2-T7): 9h00 - 18h00</li>
                    <li>Chủ nhật: 9h00 - 17h00</li>
                    <li>Đơn sau 17h00: Xử lý vào đầu ngày làm việc tiếp theo</li>
                  </ul>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">2.2. Quy Trình Thực Hiện</h3>
                  <ol>
                    <li>
                      <strong>Khởi Tạo Đơn (Created):</strong> Khách hàng tạo đơn và cung cấp đầy đủ
                      thông tin. Hệ thống chỉ chấp nhận các đơn hàng có đầy đủ thông tin và mô tả
                      chi tiết yêu cầu thiết kế.
                    </li>

                    <li>
                      <strong>Xác Nhận Và Báo Giá (Confirm):</strong> Hệ thống kiểm tra thông tin
                      đơn hàng và xác nhận giá với khách hàng. Đơn hàng có thể bị hủy trong các
                      trường hợp như thiếu tài liệu nguồn, mô tả không rõ ràng, hoặc khách hàng
                      không đồng ý với báo giá.
                    </li>

                    <li>
                      <strong>Chờ Thanh Toán (Waiting Payment):</strong> Khách hàng thực hiện thanh
                      toán theo báo giá đã xác nhận. Sau khi thanh toán được xác nhận, hệ thống tự
                      động kích hoạt quy trình xử lý đơn hàng.
                    </li>

                    <li>
                      <strong>Thiết Kế (Processing):</strong> Thời gian xử lý thông thường là trong
                      vòng 3 giờ làm việc sau khi xác nhận đơn hàng. Trường hợp yêu cầu phức tạp, hệ
                      thống sẽ thông báo và xác nhận thời gian xử lý bổ sung.
                    </li>

                    <li>
                      <strong>Phản Hồi và Chỉnh Sửa (Feedback):</strong> Khách hàng cần cung cấp
                      phản hồi trong vòng 3 giờ sau khi nhận file. POPTOK sẽ thực hiện chỉnh sửa
                      trong phạm vi yêu cầu ban đầu.
                    </li>

                    <li>
                      <strong>Hoàn Thành (Done):</strong> Đơn hàng được đánh dấu hoàn thành khi
                      khách hàng xác nhận hài lòng hoặc không có phản hồi sau thời gian quy định.
                    </li>
                  </ol>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">3. Quyền Lợi và Nghĩa Vụ</h2>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">3.1. Quyền Lợi của Khách Hàng</h3>
                  <ul>
                    <li>
                      Được cung cấp dịch vụ đúng với yêu cầu đã mô tả và kích thước chuẩn theo quy
                      định.
                    </li>
                    <li>
                      Được phản hồi và yêu cầu chỉnh sửa trong vòng 3 giờ kể từ khi nhận file.
                    </li>
                    <li>
                      Được thông báo trước về bất kỳ thay đổi nào liên quan đến thời gian xử lý.
                    </li>
                  </ul>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">3.2. Nghĩa Vụ của Khách Hàng</h3>
                  <ul>
                    <li>
                      Cung cấp thông tin rõ ràng, đầy đủ, bao gồm tài liệu nguồn và mô tả chính xác
                      yêu cầu.
                    </li>
                    <li>
                      Kiểm tra kỹ lưỡng thiết kế trong thời gian quy định để đảm bảo quyền lợi của
                      mình.
                    </li>
                    <li>Thanh toán đầy đủ và đúng thời hạn.</li>
                  </ul>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">
                    3.3. Quyền Lợi của Hệ Thống POPTOK
                  </h3>
                  <ul>
                    <li>Được quyền từ chối thực hiện đơn hàng không đủ điều kiện.</li>
                    <li>
                      Được quyền điều chỉnh thời gian xử lý trong trường hợp gặp những đơn hàng phức
                      tạp.
                    </li>
                    <li>
                      Không chịu trách nhiệm về bất kỳ khiếu nại nào sau thời gian phản hồi 3 giờ.
                    </li>
                  </ul>

                  <h3 className="mb-2 mt-6 text-xl font-semibold">
                    3.4. Nghĩa Vụ của Doanh Nghiệp POPTOK
                  </h3>
                  <ul>
                    <li>Đảm bảo thiết kế đúng theo mô tả ban đầu.</li>
                    <li>Giao file đúng thời gian cam kết.</li>
                    <li>Bảo mật tuyệt đối thông tin và dữ liệu của khách hàng.</li>
                  </ul>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">4. Giới Hạn Trách Nhiệm</h2>
                  <p>
                    POPTOK không chịu trách nhiệm cho những thiệt hại gián tiếp hay phát sinh ngoài
                    ý muốn trong quá trình bạn sử dụng dịch vụ. Chúng tôi mong bạn hiểu và đồng hành
                    cùng chúng tôi để tạo nên những giá trị tốt đẹp.
                  </p>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">5. Điều Khoản Bổ Sung</h2>
                  <ul>
                    <li>POPTOK có quyền từ chối các yêu cầu không phù hợp với quy định.</li>
                    <li>
                      Mọi tranh chấp sẽ được giải quyết dựa trên quy trình và thời gian đã ghi nhận
                      trong hệ thống.
                    </li>
                    <li>Khách hàng đồng ý với toàn bộ điều khoản khi sử dụng dịch vụ.</li>
                  </ul>
                </div>

                <div className="section">
                  <h2 className="mb-2 mt-6 text-2xl font-semibold">6. Thông Tin Liên Hệ</h2>
                  <p>
                    Mọi thắc mắc về chính sách, xin vui lòng liên hệ với đội ngũ hỗ trợ của POPTOK
                    để được giải đáp chi tiết.
                  </p>
                </div>
              </section>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default TermsOfService
