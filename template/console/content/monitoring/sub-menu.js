export const subMenu = `
                    <div class="btn_list">
                        <button type="button" class="btn_alarm" disabled>
                            경보해제
                        </button>

                        <!-- 경보해제시 빨간 버튼 -->
                        <button type="button" class="btn_alarm_red">
                            경보해제
                        </button>

                        <!-- 경보해제 버튼 누르면 나오는 버튼 -->
                        <div class="emergency_list">
                            <button type="button" class="response">
                                대응중
                            </button>
                
                            <button type="button" class="circum">
                                상황해제<br>
                                <span>환자 대응을 마치고 상황을 종료합니다.</span>
                            </button>
                        </div>
                    </div>
                    

                    <div class="container">
                        <div class="title">
                            <div>
                                <h2>
                                    <span>김환자</span>
                                    (<span>63</span>.
                                    <span>남</span>)
                                </h2>
                            </div>
                            
                            <p>
                                <span>Patient ID</span> - 
                                <span>Patient type</span>
                            </p>

                            <p>
                                <span>심장병동</span>.
                                <span>1308</span>호.
                                <span>3</span>병상
                            </p>
                        </div>

                        <div class="container">
                            <div class="management_list">
                                <div class="list on" onclick="location.href='patient.html'">
                                    <p>모니터링</p>
                                </div>
            
                                <div class="list off" onclick="location.href='arteriotony.html'">
                                    <p>협압 수동입력</p>
                                </div>
            
<!--                                <div class="list off doctor_send">-->
<!--                                    <p>담당의에게 메세지 보내기</p>-->
<!--            -->
<!--                                    <div>-->
<!--                                        <img src="/H-Connect/img/icon/share.png" alt="공유 아이콘">-->
<!--                                    </div>-->
<!--                                </div>-->
                            </div>
                        </div>
                    </div>
`;