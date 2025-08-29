# 批量获取文档
# 请求
curl 'https://drive-pc.quark.cn/1/clouddrive/file/category?pr=ucpro&fr=pc&uc_param_str=&cat=document&_page=1&_size=50&_fetch_total=1&_sort=file_type:asc,updated_at:asc' \
  -H 'accept: application/json, text/plain, */*' \
  -H 'accept-language: zh-CN,zh;q=0.9,en;q=0.8' \
  -b '_UP_A4A_11_=wb9c61e2fe7e46939cd6852ba81ab926; b-user-id=3e48dd30-d5c5-0858-fb82-d259d3dd9ef2; __sdid=AARyEjp9Oq6GSl+VYmEkvj9dL5/dfinfmQs+gLfSw86+xYDpvOnMyK0Dp8rvD/5FGOw=; _UP_335_2B_=1; xlly_s=1; _UP_D_=pc; _UP_30C_6A_=st9cc620131npk38kgqgbudzp6rmcu2m; _UP_TS_=sg198f32d844357da242a484ebc7a44eb91; _UP_E37_B7_=sg198f32d844357da242a484ebc7a44eb91; _UP_TG_=st9cc620131npk38kgqgbudzp6rmcu2m; __pus=9f7c442f1a5d2e01a31688a19ec14df9AASTraPBbn0GNjr6jxTMghBIEzNrpqhhAswhtejcm8wtYAYkG/0A8uDihv5mteYk9irTjJH6LDYobRUDvQV1P80Q; __kp=85808520-8483-11f0-928e-8b03485996b1; __kps=AARFQQzw8arWG5rVYc4vj5Ha; __ktd=l+P/plc/4CpYNZAKeE334g==; __uid=AARFQQzw8arWG5rVYc4vj5Ha; isg=BM7OhszrKojCAJ6NA5I6y-SkH6KQT5JJvC1Ah_gVdVGMW221YN9OWV1Yl4c3_Yph; tfstk=gaTEDbXqJav6MrwsRdQz3PgiSG_dJakfKU65ZQAlO9XhPDKybQOq9_9BZT-PIQBHVafhz5fCMyVn9TjPQOvMOy65-TVyFQtBUQhdZTvkUTtIfqOp9aQohQujlBIbC7u64M4hjbfAaf1HWRxlgaQohAZ_rM3Vypfg4vsksf55N_qkEMfMsOC3raXhqRqGiOXlrLj3I5fRN8q3x9qi__BGEajlrfRGB_7lELbo_Cc_uisr3_sns2nW6Oy2XMWDtOz26F53cT0ACzb986se1dXNT68NTMWcqfyL1ERDtECyyjqPUQtHd1pruA7M8p8hbauzWwO2jpSwYYzNXhAvrG-t3odvtp-cme0ZTLJMMnQH-YUCp3AMrOTnNzWDcIQN6UMT-T-MqesdyJDF_eR2z3Syo8Cidf8JY8qPx1CNhfla90Ss0Azdj2q82MeF_tGHquERxM5Nhfla2uIKW1Wjt3f..; __puus=6921a041f31ac9b26fe0bbef851e5766AATFLStpI/dpMtd5OZci0BlzJQGxrywGztkVXStJ2F84U1SzpJJvcSVATHRFdpGpwyKqWhE89Pd5yeZvUL8BN0VZe9TzCRoijph1yv41BRzVQUhlMIq41KE1AE7i/HmDJfVb3leP2JFeJ8QbHVivN2DqybgGXpP3+7jjSSAURfQC2nT5EclZ2CG9IrjbsXCl+C81y3vn8QNPPoFgGLAgqO9V' \
  -H 'origin: https://pan.quark.cn' \
  -H 'priority: u=1, i' \
  -H 'referer: https://pan.quark.cn/' \
  -H 'sec-ch-ua: "Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "macOS"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: same-site' \
  -H 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36'

# 响应结果示例
{data: {list: [{fid:"文件id",file_name:"文件名.文件格式",l_created_at:"创建时间（单位：毫秒）"}...]}, metadata:{_page:1,_size:50,_total:100}}



# 删除文件
# 请求 (filelist: 文件id列表，也就是获取文档请求时返回的fid)
curl 'https://drive-pc.quark.cn/1/clouddrive/file/delete?pr=ucpro&fr=pc&uc_param_str=' \
  -H 'accept: application/json, text/plain, */*' \
  -H 'accept-language: zh-CN,zh;q=0.9,en;q=0.8' \
  -H 'content-type: application/json' \
  -b '_UP_A4A_11_=wb9c61e2fe7e46939cd6852ba81ab926; b-user-id=3e48dd30-d5c5-0858-fb82-d259d3dd9ef2; __sdid=AARyEjp9Oq6GSl+VYmEkvj9dL5/dfinfmQs+gLfSw86+xYDpvOnMyK0Dp8rvD/5FGOw=; _UP_335_2B_=1; xlly_s=1; _UP_D_=pc; _UP_30C_6A_=st9cc620131npk38kgqgbudzp6rmcu2m; _UP_TS_=sg198f32d844357da242a484ebc7a44eb91; _UP_E37_B7_=sg198f32d844357da242a484ebc7a44eb91; _UP_TG_=st9cc620131npk38kgqgbudzp6rmcu2m; __pus=9f7c442f1a5d2e01a31688a19ec14df9AASTraPBbn0GNjr6jxTMghBIEzNrpqhhAswhtejcm8wtYAYkG/0A8uDihv5mteYk9irTjJH6LDYobRUDvQV1P80Q; __kp=85808520-8483-11f0-928e-8b03485996b1; __kps=AARFQQzw8arWG5rVYc4vj5Ha; __ktd=l+P/plc/4CpYNZAKeE334g==; __uid=AARFQQzw8arWG5rVYc4vj5Ha; isg=BM7OhszrKojCAJ6NA5I6y-SkH6KQT5JJvC1Ah_gVdVGMW221YN9OWV1Yl4c3_Yph; tfstk=gaTEDbXqJav6MrwsRdQz3PgiSG_dJakfKU65ZQAlO9XhPDKybQOq9_9BZT-PIQBHVafhz5fCMyVn9TjPQOvMOy65-TVyFQtBUQhdZTvkUTtIfqOp9aQohQujlBIbC7u64M4hjbfAaf1HWRxlgaQohAZ_rM3Vypfg4vsksf55N_qkEMfMsOC3raXhqRqGiOXlrLj3I5fRN8q3x9qi__BGEajlrfRGB_7lELbo_Cc_uisr3_sns2nW6Oy2XMWDtOz26F53cT0ACzb986se1dXNT68NTMWcqfyL1ERDtECyyjqPUQtHd1pruA7M8p8hbauzWwO2jpSwYYzNXhAvrG-t3odvtp-cme0ZTLJMMnQH-YUCp3AMrOTnNzWDcIQN6UMT-T-MqesdyJDF_eR2z3Syo8Cidf8JY8qPx1CNhfla90Ss0Azdj2q82MeF_tGHquERxM5Nhfla2uIKW1Wjt3f..; __puus=6921a041f31ac9b26fe0bbef851e5766AATFLStpI/dpMtd5OZci0BlzJQGxrywGztkVXStJ2F84U1SzpJJvcSVATHRFdpGpwyKqWhE89Pd5yeZvUL8BN0VZe9TzCRoijph1yv41BRzVQUhlMIq41KE1AE7i/HmDJfVb3leP2JFeJ8QbHVivN2DqybgGXpP3+7jjSSAURfQC2nT5EclZ2CG9IrjbsXCl+C81y3vn8QNPPoFgGLAgqO9V' \
  -H 'origin: https://pan.quark.cn' \
  -H 'priority: u=1, i' \
  -H 'referer: https://pan.quark.cn/' \
  -H 'sec-ch-ua: "Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "macOS"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: same-site' \
  -H 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36' \
  --data-raw '{"action_type":2,"filelist":["3e64e2cd77d34e9a925a19a4bf4f5dd8"],"exclude_fids":[]}'
