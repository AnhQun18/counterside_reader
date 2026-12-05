# Chân dung trong bản web Counter:Side Reader

Đối chiếu toàn bộ 4.060 mô-đun cảnh với hồ sơ nhân vật, danh mục prefab và tệp mô hình của Reader gốc. [Dữ liệu Reader gốc tại bản 4540bb1](https://github.com/myrhhcaiah/counterside_reader/tree/4540bb1dcb848cc1890e31f95274bccd068bc1be/dist/assets)

Trong 25 mã được rà lại, hai đợt cập nhật đã khôi phục **18 mã**. Vẫn thiếu **7 mã ở 34 cảnh** (231 vị trí). Một cảnh có thể dùng nhiều mã.

## Đã khôi phục

| Mã | Mô hình gốc | Cảnh và lượt đầu tiên | Căn cứ |
| --- | --- | --- | --- |
| `OFFICER_ADMIN_PATH` | `NKM_NPC_CITIZEN_M_A` | `DJEHUTY_ACT1_INTERLUDE_05.json` · `n_76` | Hồ sơ gốc OFFICER_ADMIN_PATH_QM |
| `CLIENT_EXTRA_SUPPLEMENT` | `NKM_NPC_CITIZEN_F_B` | `FALLEN_SUPPLEMENT_PROLOGUE.json` · `n_66` | Hồ sơ gốc CLIENT_EXTRA_SUPPLEMENT_QM |
| `SHAHSA_DOLL` | `OPR_SHASHA` | `DOLL_ACT3_STAGE3_END.json` · `n_57` | Sửa mã viết nhầm SHAHSA thành SHASHA trong ánh xạ |
| `FOOLSDAY_KYLE_CONTEST_SKILL` | `CUTIN_NKM_UNIT_DELTA_CA_KYLE_AP_CONTEST` | `FOOLSDAY_ACT4_STAGE2_END.json` · `n_15` | Cut-in gốc của Karin trong Otherworld Delivery Disaster |
| `LUCIA_OMEN_CUTIN` | `CUTIN_NKM_UNIT_ESPR_CA_BLUE` | `OMEN_CHARADE_STAGE8_END.json` · `n_99` | Cut-in gốc của Lucia trong La traviata |

Mô-đun `DOLL_ACT3_STAGE3_END.json` là bản trùng ngoài mục lục. Người đọc gặp đoạn này ở `DOLL_ACT3_STAGE2_END.json` trong Matryoshka Dolls. Cảnh trong mục lục đã dùng mã đúng của Sasha.

## Khôi phục thêm biến thể từ dữ liệu game

Đợt này khôi phục **13 mã ở 73 cảnh** (985 vị trí), bằng các lớp ảnh và skin đã có trong tệp Spine gốc. Một số cảnh khôi phục được một mã nhưng vẫn thiếu mã khác.

| Mã | Biến thể đã dùng | Cảnh | Vị trí |
| --- | --- | ---: | ---: |
| `KEEPER_ROOT_NPC_CAP` | Elite Warden, skin elite | 8 | 58 |
| `WATT_BORDER_ARMED` | Elite Warden, skin elite | 28 | 254 |
| `GUARD_BORDER_ELITE` | Elite Warden, skin elite | 1 | 6 |
| `PITER_BORDER_ARMED` | Elite Warden, skin elite | 22 | 173 |
| `PIRATE_NPC_FAST` | Cướp biển tóc vàng, skin SKIN_2 | 1 | 9 |
| `PIRATE_NPC_FAST_FAST` | Cướp biển tóc đen, skin SKIN_3 | 1 | 2 |
| `HORSE_BORDER` | Mô hình độc lập của ngựa bọc giáp Hermit | 1 | 1 |
| `HORSE_BORDER_NAMED` | Mô hình độc lập của ngựa bọc giáp Hermit | 6 | 10 |
| `DOG_NPC_GAMECIRCLE` | Mô hình độc lập của Cerberus trong bộ ảnh Jung Dain | 3 | 19 |
| `SEITEN_NPC_GEASS` | Mô hình Guren độc lập trong bộ ảnh Kallen Kozuki | 1 | 8 |
| `LUDWIG_MOONLIGHT_NPC_WOLF` | Rig Ludwig gốc với lớp cánh tay sói được hiển thị | 11 | 188 |
| `MORS_SHADOW_NPC_GUN` | Rig Ecclesia gốc có sẵn súng điện từ ở lớp weapon | 15 | 186 |
| `ROSARIA_FALLEN_CA_NONAME` | Rig Rosaria tóc đen gốc, tắt ba lớp hào quang | 2 | 71 |

Manifest bản Steam ghi các bundle riêng cho Elite Warden và cướp biển Front Bay. Bộ ảnh Warden chứa skin `elite` với chỏm mũ xanh và giáp vai. Atlas của cướp biển dùng chung chứa đủ ba màu tóc. Skin `SKIN_1` được chọn cho biến thể xanh để các nhân vật dùng chung rig hiện đúng màu. [Manifest Steam](https://steamdb.info/depot/1976441/manifests/) · [Ảnh Elite Warden trong The Iron Knight](https://counterside.wiki.gg/wiki/Warden#Gallery)

Các tệp Spine phụ trong bộ Curian, Jung Dain và Kallen có riêng mô hình Hermit, Cerberus và Guren. Cảnh công bố bí mật của Ludwig trong Moonlight cho thấy cánh tay phải bị biến dạng. Lớp cắt của chân dung thường che phần cánh tay sói gốc, nên Reader bỏ lớp cắt đó cho mã `_WOLF`. [The Iron Knight](https://counterside.wiki.gg/wiki/The_Iron_Knight_(story)) · [Moonlight](https://counterside.wiki.gg/wiki/Moonlight)

Ở EP 15, cảnh `EP15_ACT3_INTERLUDE12.json` gọi đúng khẩu súng điện từ của Ecclesia. Rig gốc có lớp súng khớp với cảnh. Hai cảnh hồi tưởng đổi Rosaria sang mã `OFF_HALO`, nên Reader dùng cùng hình Rosaria gốc và bỏ các lớp sáng quanh đầu. [Tình tiết EP 15](https://counterside.wiki.gg/wiki/The_Golden_Tree_and_Its_Tender)

Các bundle được liệt kê trong manifest chỉ giúp xác nhận tên tệp. Những biến thể chưa có dữ liệu hiển thị được tiếp tục ghi ở danh sách dưới đây. [Thông báo đóng dịch vụ](https://www.counterside.com/notice/item/ct/en/tbl/notice/idx/4574/P1) · [Trang Steam](https://store.steampowered.com/app/1976440/CounterSide/)

## Các cảnh còn thiếu chân dung

Mỗi dòng ghi tên tệp cảnh, toàn bộ mã lượt bị ảnh hưởng và số vị trí nhân vật thiếu. Một lượt có thể dùng cùng mã ở nhiều vị trí. Tên truyện lấy theo danh mục tiếng Anh trong Reader.

### `ABOMINATION_REPLACER`

Prefab theo hồ sơ gốc `NKM_NPC_MONSTER_ABOMINATION`. Thiếu bộ tệp mô hình cho prefab này trong dữ liệu Reader gốc.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| For the Uncrying | `HORIZON_ACT4_STAGE2_END.json` | `n_12` | 1 |
| For the Uncrying | `HORIZON_ACT4_STAGE2_START.json` | `n_100`, `n_122` | 2 |
| Moonlight | `MOONLIGHT_ACT4_STAGE1_END.json` | `n_47`, `n_48` | 2 |

### `CHASER_NPC_ESPR2`

Prefab theo hồ sơ gốc `NKM_NPC_ESPR2_CHASER`. Thiếu bộ tệp mô hình cho prefab này trong dữ liệu Reader gốc.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Frozen Corridors | `ESPR2_ACT1_INTERLUDE2.json` | `n_105`, `n_107`, `n_108` | 3 |
| Frozen Corridors | `ESPR2_ACT1_STAGE3_END.json` | `n_4`, `n_17`, `n_20`, `n_21` | 4 |
| Frozen Corridors | `ESPR2_ACT1_STAGE3_START.json` | `n_5`, `n_19`, `n_45`, `n_85`, `n_87`, `n_88` | 6 |
| Frozen Corridors | `ESPR2_ACT4_STAGE3_END.json` | `n_2`, `n_54` | 2 |
| Frozen Corridors | `ESPR2_ACT4_STAGE3_START.json` | `n_64`, `n_65` | 2 |
| Frozen Corridors | `ESPR2_ACT6_STAGE3_START.json` | `n_49`, `n_61`, `n_62` | 3 |

### `GLEIPNIR_SHIP`

Prefab theo hồ sơ gốc `NKM_SHIP_A_GLEIPNIR`. Thiếu bộ tệp mô hình cho prefab này trong dữ liệu Reader gốc.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| EP. 12 | `EP12_ACT3_STAGE2_END.json` | `n_130`, `n_131`, `n_132`, `n_133`, `n_135` | 5 |

### `MODER_BOSS`

Prefab theo hồ sơ gốc `NKM_MONSTER_BOSS_BASIC_FIERCE_MODERATOR_TYPE_A`. Thiếu bộ tệp mô hình cho prefab này trong dữ liệu Reader gốc.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| EP. 13 | `EP13_ACT1_STAGE3_END.json` | `n_12`, `n_14`, `n_17`, `n_18` | 4 |
| EP. 13 | `EP13_ACT1_STAGE3_START.json` | `n_168`, `n_170`, `n_171`, `n_172`, `n_185`, `n_186`, `n_200`, `n_201` | 8 |
| EP. 13 | `EP13_ACT3_STAGE3_END.json` | `n_4`, `n_5`, `n_47`, `n_48`, `n_90`, `n_91`, `n_107`, `n_108`, `n_145` | 9 |
| Neverland Nevermore | `NEVERLAND_ACT2_STAGE1_END.json` | `n_59` | 1 |
| Golden Vale's Legacy | `OMEN_CAMPAMENTO_STAGE2_END.json` | `n_7`, `n_8`, `n_104`, `n_105`, `n_106` | 5 |
| Golden Vale's Legacy | `OMEN_CAMPAMENTO_STAGE2_START.json` | `n_96`, `n_108` | 2 |
| Vice President's Holidays | `SUMMER2021_ACT2_STAGE4_END.json` | `n_99` | 1 |
| Vice President's Holidays | `SUMMER2021_ACT2_STAGE5_END.json` | `n_5`, `n_6`, `n_13`, `n_14`, `n_33` | 5 |
| Vice President's Holidays | `SUMMER2021_ACT2_STAGE5_START.json` | `n_2`, `n_21`, `n_22`, `n_46` | 4 |
| Vice President's Holidays | `SUMMER2021_ACT3_STAGE4_END.json` | `n_148`, `n_149`, `n_150` | 3 |
| Alice Emergency | `YAKSHA_ACT3_STAGE1_END.json` | `n_2`, `n_8`, `n_9`, `n_10`, `n_29`, `n_30`, `n_31`, `n_36`, `n_37` | 9 |
| Alice Emergency | `YAKSHA_ACT3_STAGE1_START.json` | `n_193`, `n_194`, `n_195`, `n_203`, `n_204`, `n_224`, `n_225`, `n_255`, `n_256` | 9 |
| Alice Emergency | `YAKSHA_ACT3_STAGE2_END.json` | `n_4`, `n_5` | 2 |

### `SIMURGH_NPC`

Prefab theo hồ sơ gốc `NKM_MOB_BOSS_EVENT_ALICE_YAKSHA_SIMURGH`. Thiếu bộ tệp mô hình cho prefab này trong dữ liệu Reader gốc.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Alice Emergency | `YAKSHA_ACT4_STAGE1_MID.json` | `n_9`, `n_10`, `n_15`, `n_16`, `n_17`, `n_18`, `n_19`, `n_72`, `n_73`, `n_74` | 10 |
| Alice Emergency | `YAKSHA_ACT4_STAGE1_START.json` | `n_74`, `n_75`, `n_78`, `n_79`, `n_83`, `n_85`, `n_86`, `n_87`, `n_88`, `n_89`, `n_93`, `n_96`, `n_97`, `n_98` | 14 |

### `SPENCER_FLOOR_NAME`

Prefab theo hồ sơ gốc `NKM_NPC_LIFT_ENGINEER`. Thiếu rig NPC Diana. Hồ sơ Spencer khác trỏ đến mô hình Chamber Engineer.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Fallen Floor | `FALLENFLOOR_ACT2_INTERLUDE4.json` | `n_33`, `n_40`, `n_43` | 3 |

### `YOO_MI_NA_NPC_FOOLSDAY_LITTLE`

Prefab theo hồ sơ gốc `NKM_UNIT_C_YOO_MI_NA_FOOLSDAY_LITTLE`. Lời thoại xác nhận Yoo Mina bị thu nhỏ bởi một loại đồ uống. Có tranh Foolsday gốc, còn thiếu cấu hình hiển thị phiên bản thu nhỏ.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Otherworld Delivery Disaster | `FOOLSDAY_PART1_NODE2_END.json` | `n_73`, `n_74`, `n_75`, `n_76`, `n_77`, `n_78`, `n_79`, `n_80` | 8 |
| Otherworld Delivery Disaster | `FOOLSDAY_PART1_NODE3_END.json` | `n_39`, `n_40`, `n_41`, `n_42`, `n_43`, `n_46`, `n_48`, `n_52`, `n_53`, `n_68`, `n_69`, `n_74`, `n_75`, `n_76`, `n_79`, `n_86`, `n_91`, `n_97`, `n_98`, `n_101`, `n_104`, `n_108`, `n_113`, `n_119` | 24 |
| Otherworld Delivery Disaster | `FOOLSDAY_PART1_NODE3_START.json` | `n_9`, `n_15`, `n_16`, `n_17`, `n_20`, `n_21`, `n_22`, `n_34`, `n_35`, `n_41`, `n_42`, `n_43`, `n_44`, `n_45`, `n_47`, `n_48`, `n_51`, `n_55`, `n_57`, `n_58`, `n_65`, `n_70`, `n_74` | 23 |
| Otherworld Delivery Disaster | `FOOLSDAY_PART1_NODE4_END.json` | `n_15`, `n_16`, `n_30`, `n_31`, `n_32`, `n_33`, `n_34`, `n_35`, `n_36`, `n_64`, `n_69`, `n_70`, `n_71`, `n_72`, `n_73`, `n_74`, `n_81`, `n_82`, `n_83`, `n_84`, `n_94`, `n_96` | 22 |
| Otherworld Delivery Disaster | `FOOLSDAY_PART1_NODE4_START.json` | `n_25`, `n_26`, `n_27`, `n_28`, `n_29`, `n_30`, `n_31`, `n_32`, `n_33`, `n_34`, `n_35`, `n_36`, `n_40`, `n_43`, `n_66` | 15 |
| Otherworld Delivery Disaster | `FOOLSDAY_PART1_NODE5_END.json` | `n_5`, `n_6`, `n_7`, `n_31`, `n_35`, `n_36`, `n_37`, `n_38` | 8 |
| Otherworld Delivery Disaster | `FOOLSDAY_PART1_NODE6_END.json` | `n_13`, `n_14`, `n_15`, `n_16`, `n_17`, `n_18`, `n_29`, `n_30` | 8 |
| Otherworld Delivery Disaster | `FOOLSDAY_PART1_NODE6_START.json` | `n_4`, `n_8`, `n_9`, `n_10` | 4 |
