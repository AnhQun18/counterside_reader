# Chân dung trong bản web Counter:Side Reader

Đối chiếu toàn bộ 4.060 mô-đun cảnh với hồ sơ nhân vật, danh mục prefab và tệp mô hình của Reader gốc. [Dữ liệu Reader gốc tại bản 4540bb1](https://github.com/myrhhcaiah/counterside_reader/tree/4540bb1dcb848cc1890e31f95274bccd068bc1be/dist/assets)

Trong 25 mã được rà lại, đã khôi phục **5 mã ở 5 mô-đun cảnh**. Vẫn thiếu **20 mã ở 106 cảnh**. Một cảnh có thể dùng nhiều mã.

## Đã khôi phục

| Mã | Mô hình gốc | Cảnh và lượt đầu tiên | Căn cứ |
| --- | --- | --- | --- |
| `OFFICER_ADMIN_PATH` | `NKM_NPC_CITIZEN_M_A` | `DJEHUTY_ACT1_INTERLUDE_05.json` · `n_76` | Hồ sơ gốc OFFICER_ADMIN_PATH_QM |
| `CLIENT_EXTRA_SUPPLEMENT` | `NKM_NPC_CITIZEN_F_B` | `FALLEN_SUPPLEMENT_PROLOGUE.json` · `n_66` | Hồ sơ gốc CLIENT_EXTRA_SUPPLEMENT_QM |
| `SHAHSA_DOLL` | `OPR_SHASHA` | `DOLL_ACT3_STAGE3_END.json` · `n_57` | Sửa mã viết nhầm SHAHSA thành SHASHA trong ánh xạ |
| `FOOLSDAY_KYLE_CONTEST_SKILL` | `CUTIN_NKM_UNIT_DELTA_CA_KYLE_AP_CONTEST` | `FOOLSDAY_ACT4_STAGE2_END.json` · `n_15` | Cut-in gốc của Karin trong Otherworld Delivery Disaster |
| `LUCIA_OMEN_CUTIN` | `CUTIN_NKM_UNIT_ESPR_CA_BLUE` | `OMEN_CHARADE_STAGE8_END.json` · `n_99` | Cut-in gốc của Lucia trong La traviata |

Mô-đun `DOLL_ACT3_STAGE3_END.json` là bản trùng ngoài mục lục. Người đọc gặp đoạn này ở `DOLL_ACT3_STAGE2_END.json` trong Matryoshka Dolls. Cảnh trong mục lục đã dùng mã đúng của Sasha.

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

### `DOG_NPC_GAMECIRCLE`

Prefab theo hồ sơ gốc `NKM_NPC_DAIN_PUPPY`. Thiếu bộ tệp mô hình cho prefab này trong dữ liệu Reader gốc.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Counters Saga | `GAMECIRCLE_ACT2_INTERUDE1.json` | `n_16`, `n_29`, `n_30` | 3 |
| Counters Saga | `GAMECIRCLE_ACT2_STAGE1_END.json` | `n_37` | 1 |
| Counters Saga | `GAMECIRCLE_ACT2_STAGE1_START.json` | `n_20`, `n_21`, `n_22`, `n_23`, `n_24`, `n_25`, `n_26`, `n_27`, `n_28`, `n_29`, `n_30`, `n_47`, `n_48`, `n_77`, `n_122` | 15 |

### `GLEIPNIR_SHIP`

Prefab theo hồ sơ gốc `NKM_SHIP_A_GLEIPNIR`. Thiếu bộ tệp mô hình cho prefab này trong dữ liệu Reader gốc.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| EP. 12 | `EP12_ACT3_STAGE2_END.json` | `n_130`, `n_131`, `n_132`, `n_133`, `n_135` | 5 |

### `GUARD_BORDER_ELITE`

Prefab theo hồ sơ gốc `NKM_NPC_HUNTER_ELITE`. Có sprite chiến đấu Hunter Elite, còn thiếu rig chân dung và các biểu cảm mà cảnh gọi.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| The Iron Knight | `BORDER_ACT1_STAGE2_START.json` | `n_33`, `n_34`, `n_40`, `n_41`, `n_53`, `n_54` | 6 |

### `HORSE_BORDER`

Prefab theo hồ sơ gốc `NKM_NPC_BORDER_HORSE`. Thiếu prefab NPC của Curian. Dữ liệu có các mô hình đơn vị khác của Curian.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| The Iron Knight | `BORDER_ACT1_STAGE2_END.json` | `n_35` | 1 |

### `HORSE_BORDER_NAMED`

Prefab theo hồ sơ gốc `NKM_NPC_BORDER_HORSE`. Thiếu prefab NPC của Curian. Dữ liệu có các mô hình đơn vị khác của Curian.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| The Iron Knight | `BORDER_ACT1_INTERLUDE3.json` | `n_13`, `n_19` | 2 |
| The Iron Knight | `BORDER_ACT2_INTERLUDE2.json` | `n_19`, `n_22` | 2 |
| The Iron Knight | `BORDER_ACT2_STAGE3_END.json` | `n_149` | 1 |
| The Iron Knight | `BORDER_ACT2_STAGE3_START.json` | `n_114`, `n_116`, `n_117` | 3 |
| The Iron Knight | `BORDER_ACT3_STAGE3_START.json` | `n_27` | 1 |
| EP. 15 | `EP15_ACT4_INTERLUDE19.json` | `n_253` | 1 |

### `KEEPER_ROOT_NPC_CAP`

Prefab theo hồ sơ gốc `NKM_NPC_HUNTER_ELITE`. Có sprite chiến đấu Hunter Elite, còn thiếu rig chân dung và các biểu cảm mà cảnh gọi.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Avenger | `AVENGER_ACT1_STAGE2_START.json` | `n_2`, `n_3` | 2 |
| Avenger | `AVENGER_ACT3_STAGE3_END.json` | `n_4`, `n_163`, `n_164` | 3 |
| Avenger | `AVENGER_ACT4_INTERLUDE2.json` | `n_152`, `n_153`, `n_157`, `n_158`, `n_161`, `n_165`, `n_166`, `n_170`, `n_173`, `n_174`, `n_175` | 11 |
| Avenger | `AVENGER_ACT4_INTERLUDE3.json` | `n_48`, `n_51`, `n_55`, `n_57`, `n_58`, `n_62`, `n_70`, `n_71`, `n_73`, `n_74` | 10 |
| Avenger | `AVENGER_ACT4_STAGE3_END.json` | `n_3` | 1 |
| Avenger | `AVENGER_ACT4_STAGE3_START.json` | `n_3`, `n_6`, `n_20`, `n_26`, `n_27`, `n_34`, `n_46`, `n_52`, `n_86` | 9 |
| Avenger | `AVENGER_ACT5_INTERLUDE3.json` | `n_26`, `n_30`, `n_31`, `n_32`, `n_33`, `n_34`, `n_35`, `n_37`, `n_56`, `n_57`, `n_62`, `n_63`, `n_65`, `n_68`, `n_69` | 15 |
| Avenger | `AVENGER_ACT5_STAGE1_END.json` | `n_89`, `n_90`, `n_91`, `n_92`, `n_93`, `n_95`, `n_96` | 7 |

### `LUDWIG_MOONLIGHT_NPC_WOLF`

Prefab theo hồ sơ gốc `NKM_NPC_MOONLIGHT_LUDWIG_WOLF`. Thiếu biến thể sói. Dữ liệu có chân dung Ludwig thường.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Moonlight | `MOONLIGHT_ACT3_INTERUDE4.json` | `n_15`, `n_16`, `n_18`, `n_28`, `n_29`, `n_39`, `n_40`, `n_44`, `n_45`, `n_47`, `n_52`, `n_53`, `n_54`, `n_60`, `n_61`, `n_70`, `n_71`, `n_72`, `n_74`, `n_78`, `n_79`, `n_80`, `n_87`, `n_88`, `n_92`, `n_93`, `n_95`, `n_96`, `n_100`, `n_101`, `n_105`, `n_106`, `n_107`, `n_111`, `n_113`, `n_117`, `n_118` | 37 |
| Moonlight | `MOONLIGHT_ACT3_INTERUDE5.json` | `n_82`, `n_83`, `n_92`, `n_93`, `n_94` | 5 |
| Moonlight | `MOONLIGHT_ACT3_INTERUDE6.json` | `n_12`, `n_14`, `n_15`, `n_17`, `n_18`, `n_25`, `n_34`, `n_35`, `n_39`, `n_40`, `n_41`, `n_46`, `n_47`, `n_48`, `n_59`, `n_60`, `n_61` | 17 |
| Moonlight | `MOONLIGHT_ACT3_INTERUDE7.json` | `n_15`, `n_16`, `n_17`, `n_18`, `n_44`, `n_45`, `n_46`, `n_54`, `n_55`, `n_57` | 10 |
| Moonlight | `MOONLIGHT_ACT3_INTERUDE8.json` | `n_35`, `n_36`, `n_37`, `n_42`, `n_43`, `n_44`, `n_65`, `n_66`, `n_68` | 9 |
| Moonlight | `MOONLIGHT_ACT3_STAGE2_END.json` | `n_5`, `n_6`, `n_13`, `n_15`, `n_18`, `n_19`, `n_22`, `n_23`, `n_24`, `n_26`, `n_27`, `n_28`, `n_29`, `n_30` | 14 |
| Moonlight | `MOONLIGHT_ACT3_STAGE2_START.json` | `n_7`, `n_8`, `n_10`, `n_11`, `n_12`, `n_15`, `n_16`, `n_17`, `n_35`, `n_36`, `n_38`, `n_47`, `n_48`, `n_49` | 14 |
| Moonlight | `MOONLIGHT_ACT3_STAGE3_END.json` | `n_5`, `n_6`, `n_7`, `n_9`, `n_20`, `n_21`, `n_22`, `n_24`, `n_30`, `n_31`, `n_37`, `n_38`, `n_39`, `n_41`, `n_46`, `n_47`, `n_48`, `n_52`, `n_54` | 19 |
| Moonlight | `MOONLIGHT_ACT3_STAGE3_START.json` | `n_8`, `n_9`, `n_10`, `n_11`, `n_13`, `n_14`, `n_15`, `n_16`, `n_17`, `n_18`, `n_20`, `n_22`, `n_23`, `n_24`, `n_34`, `n_35`, `n_44`, `n_45`, `n_57` | 19 |
| Moonlight | `MOONLIGHT_ACT4_STAGE1_END.json` | `n_8`, `n_9`, `n_14`, `n_20`, `n_21`, `n_28`, `n_35`, `n_40`, `n_41`, `n_43`, `n_44`, `n_50`, `n_51`, `n_53`, `n_55`, `n_56`, `n_57`, `n_58`, `n_61`, `n_62`, `n_74`, `n_75`, `n_76`, `n_77` | 24 |
| Moonlight | `MOONLIGHT_ACT4_STAGE1_START.json` | `n_3`, `n_4`, `n_5`, `n_12`, `n_13`, `n_15`, `n_16`, `n_18`, `n_21`, `n_22`, `n_23`, `n_25`, `n_28`, `n_30`, `n_31`, `n_32`, `n_33`, `n_39`, `n_40`, `n_53` | 20 |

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

### `MORS_SHADOW_NPC_GUN`

Prefab theo hồ sơ gốc `NKM_NPC_CHILD_ARMOR_GUN`. Thiếu biến thể Ecclesia cầm súng. Dữ liệu có rig CHILD_ARMOR thông thường.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| EP. 15 | `EP15_ACT2_INTERLUDE9.json` | `n_3`, `n_4`, `n_6`, `n_8`, `n_9`, `n_12`, `n_28`, `n_29`, `n_33`, `n_35`, `n_36`, `n_37` | 12 |
| EP. 15 | `EP15_ACT2_STAGE1_END.json` | `n_5`, `n_11`, `n_16`, `n_17` | 4 |
| EP. 15 | `EP15_ACT2_STAGE1_START.json` | `n_8`, `n_9`, `n_16`, `n_17`, `n_21`, `n_22`, `n_25`, `n_26`, `n_35`, `n_36`, `n_55`, `n_60`, `n_63`, `n_67`, `n_68` | 15 |
| EP. 15 | `EP15_ACT3_INTERLUDE12.json` | `n_158`, `n_161`, `n_167`, `n_168` | 4 |
| EP. 15 | `EP15_ACT3_INTERLUDE13.json` | `n_11`, `n_13`, `n_14`, `n_15`, `n_17`, `n_18`, `n_60`, `n_61`, `n_62`, `n_63`, `n_67`, `n_69`, `n_70`, `n_72`, `n_73`, `n_74`, `n_76`, `n_77`, `n_78`, `n_79`, `n_80`, `n_89`, `n_103`, `n_104`, `n_105`, `n_107`, `n_119` | 27 |
| EP. 15 | `EP15_ACT3_INTERLUDE14.json` | `n_156` | 1 |
| EP. 15 | `EP15_ACT4_INTERLUDE16.json` | `n_100`, `n_101`, `n_102`, `n_103`, `n_159`, `n_160`, `n_161`, `n_162`, `n_163`, `n_164`, `n_165`, `n_167`, `n_170`, `n_171`, `n_172`, `n_173`, `n_174`, `n_175`, `n_178`, `n_179`, `n_182`, `n_183`, `n_186`, `n_187`, `n_188`, `n_189`, `n_194`, `n_195` | 28 |
| EP. 15 | `EP15_ACT4_INTERLUDE17.json` | `n_162`, `n_164`, `n_165`, `n_167`, `n_168` | 5 |
| EP. 15 | `EP15_ACT4_INTERLUDE19.json` | `n_26`, `n_29`, `n_30`, `n_31`, `n_33`, `n_34`, `n_37`, `n_38`, `n_40`, `n_41`, `n_42`, `n_57`, `n_58`, `n_60`, `n_61`, `n_62`, `n_63`, `n_64`, `n_67`, `n_68`, `n_69`, `n_70`, `n_73`, `n_74`, `n_75`, `n_76`, `n_80`, `n_110`, `n_111`, `n_232`, `n_233`, `n_234`, `n_235`, `n_236`, `n_237`, `n_238`, `n_239`, `n_240`, `n_244` | 39 |
| EP. 15 | `EP15_ACT4_STAGE2_START.json` | `n_4`, `n_9`, `n_10`, `n_11`, `n_12`, `n_23`, `n_24`, `n_25`, `n_28`, `n_29`, `n_31`, `n_32`, `n_33`, `n_34` | 14 |
| EP. 15 | `EP15_ACT4_STAGE4_END.json` | `n_58`, `n_59`, `n_60`, `n_61`, `n_124` | 5 |
| EP. 15 | `EP15_ACT4_STAGE4_START.json` | `n_14`, `n_15`, `n_19`, `n_20`, `n_21`, `n_22`, `n_23`, `n_24`, `n_25`, `n_26`, `n_27`, `n_28`, `n_33`, `n_43`, `n_44` | 15 |
| EP. 15 | `EP15_ACT4_STAGE5_END.json` | `n_3`, `n_4`, `n_6`, `n_36`, `n_37` | 5 |
| EP. 15 | `EP15_ACT4_STAGE6_MID2.json` | `n_4`, `n_5` | 2 |
| EP. 15 | `EP15_ACT4_STAGE6_START.json` | `n_45`, `n_46`, `n_47`, `n_48`, `n_170`, `n_171`, `n_172`, `n_173`, `n_174`, `n_175` | 10 |

### `PIRATE_NPC_FAST`

Prefab theo hồ sơ gốc `NKM_NPC_FRONTBAY_PIRATE_YELLOW`. Thiếu biến thể cướp biển vàng. Dữ liệu có biến thể xanh lá.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Adrift | `OMEN_FRONTBAY_INTERUDE2.json` | `n_80`, `n_81`, `n_87`, `n_88`, `n_89`, `n_90`, `n_100`, `n_101`, `n_102` | 9 |

### `PIRATE_NPC_FAST_FAST`

Prefab theo hồ sơ gốc `NKM_NPC_FRONTBAY_PIRATE_BLACK`. Thiếu biến thể cướp biển đen. Dữ liệu có biến thể xanh lá.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Adrift | `OMEN_FRONTBAY_INTERUDE10.json` | `n_29`, `n_30` | 2 |

### `PITER_BORDER_ARMED`

Prefab theo hồ sơ gốc `NKM_NPC_HUNTER_ELITE`. Có sprite chiến đấu Hunter Elite, còn thiếu rig chân dung và các biểu cảm mà cảnh gọi.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| The Iron Knight | `BORDER_ACT2_INTERLUDE1.json` | `n_5`, `n_6`, `n_7`, `n_35`, `n_37`, `n_38`, `n_39`, `n_42`, `n_46`, `n_49`, `n_60`, `n_74`, `n_75`, `n_76`, `n_77`, `n_78`, `n_79`, `n_80`, `n_114` | 19 |
| The Iron Knight | `BORDER_ACT2_INTERLUDE4.json` | `n_16`, `n_25`, `n_37`, `n_38`, `n_39`, `n_40` | 6 |
| The Iron Knight | `BORDER_ACT2_INTERLUDE5.json` | `n_3`, `n_4`, `n_5`, `n_6`, `n_7`, `n_8`, `n_9`, `n_10`, `n_11`, `n_12`, `n_31`, `n_33`, `n_34`, `n_36`, `n_37`, `n_39`, `n_40` | 17 |
| The Iron Knight | `BORDER_ACT2_INTERLUDE6.json` | `n_192`, `n_193`, `n_194`, `n_195`, `n_330`, `n_331` | 6 |
| The Iron Knight | `BORDER_ACT2_STAGE1_END.json` | `n_32` | 1 |
| The Iron Knight | `BORDER_ACT2_STAGE2_END.json` | `n_29`, `n_35`, `n_37`, `n_38`, `n_39`, `n_40`, `n_41`, `n_42`, `n_43`, `n_83` | 10 |
| The Iron Knight | `BORDER_ACT2_STAGE2_START.json` | `n_5`, `n_7`, `n_8`, `n_9`, `n_10`, `n_11`, `n_12`, `n_13`, `n_14`, `n_15`, `n_16`, `n_17`, `n_18`, `n_19`, `n_22` | 15 |
| The Iron Knight | `BORDER_ACT2_STAGE3_END.json` | `n_76`, `n_77`, `n_92`, `n_162`, `n_166`, `n_168` | 6 |
| The Iron Knight | `BORDER_ACT2_STAGE3_START.json` | `n_31`, `n_32`, `n_33`, `n_34`, `n_35`, `n_37`, `n_41`, `n_59`, `n_60`, `n_61`, `n_62`, `n_63`, `n_86`, `n_87`, `n_100`, `n_101`, `n_102`, `n_124`, `n_132` | 19 |
| The Iron Knight | `BORDER_ACT3_EPILOGUE1.json` | `n_41`, `n_42`, `n_43`, `n_44`, `n_45`, `n_46`, `n_47`, `n_52`, `n_53`, `n_57`, `n_58`, `n_73`, `n_81`, `n_113` | 14 |
| The Iron Knight | `BORDER_ACT3_STAGE1_END.json` | `n_4`, `n_7`, `n_139`, `n_140`, `n_145`, `n_146`, `n_153`, `n_184`, `n_185`, `n_187`, `n_195` | 11 |
| The Iron Knight | `BORDER_ACT3_STAGE1_START.json` | `n_54`, `n_74`, `n_89`, `n_90` | 4 |
| The Iron Knight | `BORDER_ACT3_STAGE2_END.json` | `n_3`, `n_4`, `n_5`, `n_6`, `n_11`, `n_13`, `n_14`, `n_16`, `n_18`, `n_44`, `n_77`, `n_93`, `n_97`, `n_98` | 14 |
| The Iron Knight | `BORDER_ACT3_STAGE4_START.json` | `n_48`, `n_49`, `n_50`, `n_51`, `n_67`, `n_97` | 6 |
| The Iron Knight | `BORDER_ACT3_STAGE6_END.json` | `n_13`, `n_14`, `n_15`, `n_16`, `n_17`, `n_51`, `n_52` | 7 |
| The Iron Knight | `BORDER_ACT3_STAGE6_START.json` | `n_2`, `n_3` | 2 |
| EP. 11 | `EP11_ACT4_STAGE5_START.json` | `n_48` | 1 |
| EP. 15 | `EP15_ACT3_STAGE5_END.json` | `n_115`, `n_119`, `n_120` | 3 |
| EP. 15 | `EP15_ACT4_EPILOGUE2.json` | `n_72`, `n_73` | 2 |
| EP. 15 | `EP15_ACT4_INTERLUDE18.json` | `n_116`, `n_118`, `n_119`, `n_120`, `n_121`, `n_122`, `n_123` | 7 |
| EP. 15 | `EP15_ACT4_STAGE5_END.json` | `n_61`, `n_62` | 2 |
| Frozen Corridors | `ESPR2_ACT7_STAGE2_END.json` | `n_45` | 1 |

### `ROSARIA_FALLEN_CA_NONAME`

Prefab theo hồ sơ gốc `NKM_UNIT_FALLEN_CA_ROSARIA_OFF_HALO`. Thiếu biến thể Rosaria tóc đen bỏ vòng hào quang. Dữ liệu có rig Rosaria thường và các biến thể khác.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| EP. 15 | `EP15_ACT3_STAGE6_MID.json` | `n_20`, `n_21`, `n_22`, `n_23` | 4 |
| EP. 15 | `EP15_ACT3_STAGE6_START.json` | `n_2`, `n_3`, `n_5`, `n_6`, `n_7`, `n_8`, `n_9`, `n_10`, `n_11`, `n_12`, `n_13`, `n_14`, `n_15`, `n_16`, `n_20`, `n_21`, `n_23`, `n_24`, `n_28`, `n_29`, `n_30`, `n_31`, `n_33`, `n_34`, `n_37`, `n_40`, `n_41`, `n_42`, `n_43`, `n_45`, `n_51`, `n_54`, `n_55`, `n_59`, `n_60`, `n_61`, `n_62`, `n_63`, `n_66`, `n_69`, `n_70`, `n_87`, `n_88`, `n_89`, `n_90`, `n_102`, `n_103`, `n_104`, `n_106`, `n_109`, `n_110`, `n_112`, `n_113`, `n_117`, `n_118`, `n_119`, `n_120`, `n_121`, `n_123`, `n_126`, `n_135`, `n_136`, `n_138`, `n_141`, `n_142`, `n_143`, `n_145` | 67 |

### `SEITEN_NPC_GEASS`

Prefab theo hồ sơ gốc `NKM_NPC_GEASS_SEITEN`. Thiếu prefab NPC Guren được chỉ định trong cảnh.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| Never-ending Festival Preparations | `COLLABO2022_ACT1_PROLOGUE1.json` | `n_56`, `n_57`, `n_58`, `n_76`, `n_77`, `n_92`, `n_93`, `n_94` | 8 |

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

### `WATT_BORDER_ARMED`

Prefab theo hồ sơ gốc `NKM_NPC_HUNTER_ELITE`. Có sprite chiến đấu Hunter Elite, còn thiếu rig chân dung và các biểu cảm mà cảnh gọi.

| Truyện | Tệp cảnh | Lượt bị ảnh hưởng | Vị trí thiếu |
| --- | --- | --- | ---: |
| The Iron Knight | `BORDER_ACT1_INTERLUDE1.json` | `n_28`, `n_29`, `n_31`, `n_32`, `n_33`, `n_34`, `n_35`, `n_39`, `n_40` | 9 |
| The Iron Knight | `BORDER_ACT1_INTERLUDE3.json` | `n_45`, `n_46`, `n_47`, `n_48`, `n_49`, `n_50`, `n_51`, `n_52` | 8 |
| The Iron Knight | `BORDER_ACT1_STAGE2_END.json` | `n_4`, `n_8`, `n_9`, `n_10`, `n_19`, `n_20`, `n_21`, `n_31`, `n_32`, `n_40` | 10 |
| The Iron Knight | `BORDER_ACT1_STAGE2_START.json` | `n_56`, `n_64`, `n_65`, `n_72`, `n_73`, `n_76`, `n_78`, `n_79`, `n_90`, `n_91` | 10 |
| The Iron Knight | `BORDER_ACT1_STAGE3_END.json` | `n_4`, `n_5`, `n_8`, `n_10`, `n_11`, `n_12`, `n_13`, `n_14`, `n_15` | 9 |
| The Iron Knight | `BORDER_ACT1_STAGE3_START.json` | `n_102`, `n_103`, `n_104`, `n_105`, `n_109`, `n_112`, `n_115`, `n_137`, `n_207`, `n_209`, `n_213`, `n_214`, `n_215`, `n_216`, `n_217`, `n_223`, `n_224` | 17 |
| The Iron Knight | `BORDER_ACT1_STAGE4_END.json` | `n_10`, `n_17`, `n_18`, `n_19` | 4 |
| The Iron Knight | `BORDER_ACT1_STAGE4_START.json` | `n_2`, `n_9`, `n_16`, `n_17`, `n_18`, `n_19`, `n_20`, `n_22`, `n_23`, `n_29`, `n_30`, `n_33`, `n_49`, `n_50`, `n_62`, `n_76`, `n_78`, `n_79`, `n_80`, `n_86`, `n_87`, `n_88`, `n_89`, `n_90`, `n_94`, `n_95`, `n_97`, `n_99`, `n_100`, `n_101`, `n_102`, `n_103`, `n_104`, `n_105`, `n_106`, `n_109`, `n_110` | 37 |
| The Iron Knight | `BORDER_ACT2_INTERLUDE1.json` | `n_12`, `n_31` | 2 |
| The Iron Knight | `BORDER_ACT2_INTERLUDE4.json` | `n_38`, `n_39`, `n_40` | 3 |
| The Iron Knight | `BORDER_ACT2_INTERLUDE5.json` | `n_2`, `n_3`, `n_4`, `n_5`, `n_6`, `n_7`, `n_8`, `n_9`, `n_10`, `n_11`, `n_12`, `n_25` | 12 |
| The Iron Knight | `BORDER_ACT2_INTERLUDE6.json` | `n_331`, `n_334` | 2 |
| The Iron Knight | `BORDER_ACT2_STAGE1_END.json` | `n_34`, `n_35` | 2 |
| The Iron Knight | `BORDER_ACT2_STAGE2_END.json` | `n_82`, `n_83` | 2 |
| The Iron Knight | `BORDER_ACT2_STAGE2_START.json` | `n_7`, `n_8`, `n_9`, `n_10`, `n_11`, `n_12`, `n_13`, `n_14`, `n_15`, `n_16`, `n_17`, `n_18`, `n_19` | 13 |
| The Iron Knight | `BORDER_ACT2_STAGE3_END.json` | `n_48`, `n_49`, `n_50`, `n_51`, `n_168` | 5 |
| The Iron Knight | `BORDER_ACT2_STAGE3_START.json` | `n_29`, `n_31`, `n_32`, `n_33`, `n_34`, `n_35`, `n_57`, `n_58`, `n_59`, `n_60`, `n_61`, `n_62`, `n_63`, `n_87`, `n_102`, `n_122` | 16 |
| The Iron Knight | `BORDER_ACT3_EPILOGUE1.json` | `n_42`, `n_43`, `n_44`, `n_45`, `n_46`, `n_47`, `n_53`, `n_60`, `n_80`, `n_81`, `n_115` | 11 |
| The Iron Knight | `BORDER_ACT3_STAGE1_END.json` | `n_140`, `n_146`, `n_152`, `n_153`, `n_169`, `n_187`, `n_194`, `n_195` | 8 |
| The Iron Knight | `BORDER_ACT3_STAGE1_START.json` | `n_56`, `n_70`, `n_82`, `n_88`, `n_89`, `n_90` | 6 |
| The Iron Knight | `BORDER_ACT3_STAGE2_END.json` | `n_115`, `n_124`, `n_125`, `n_145`, `n_146`, `n_154`, `n_155`, `n_156`, `n_157` | 9 |
| The Iron Knight | `BORDER_ACT3_STAGE3_START.json` | `n_69`, `n_70`, `n_71`, `n_72`, `n_73`, `n_74`, `n_75`, `n_76`, `n_77`, `n_78`, `n_79`, `n_80`, `n_83`, `n_86`, `n_100`, `n_101`, `n_107`, `n_111`, `n_112`, `n_121`, `n_143`, `n_144`, `n_146` | 23 |
| The Iron Knight | `BORDER_ACT3_STAGE4_START.json` | `n_2`, `n_3`, `n_4`, `n_5`, `n_22`, `n_23`, `n_24`, `n_25`, `n_33`, `n_49`, `n_50`, `n_51`, `n_60`, `n_62`, `n_63`, `n_64`, `n_65`, `n_71`, `n_72`, `n_73`, `n_88` | 21 |
| The Iron Knight | `BORDER_ACT3_STAGE6_END.json` | `n_10`, `n_11`, `n_12`, `n_13`, `n_14`, `n_15`, `n_16`, `n_17`, `n_52` | 9 |
| The Iron Knight | `BORDER_ACT3_STAGE6_START.json` | `n_3` | 1 |
| EP. 15 | `EP15_ACT4_EPILOGUE2.json` | `n_71`, `n_72` | 2 |
| EP. 15 | `EP15_ACT4_STAGE5_END.json` | `n_62` | 1 |
| Frozen Corridors | `ESPR2_ACT7_STAGE2_END.json` | `n_44`, `n_45` | 2 |

### `YOO_MI_NA_NPC_FOOLSDAY_LITTLE`

Prefab theo hồ sơ gốc `NKM_UNIT_C_YOO_MI_NA_FOOLSDAY_LITTLE`. Thiếu biến thể Yoo Mina lúc nhỏ. Dữ liệu có các mô hình Foolsday khác.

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
