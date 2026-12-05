def txtfile_makerProcess(txt):
    filename = "SRT_file.srt"

    with open(filename, "w", encoding="utf-8") as file:
        file.write(txt)

    print("File written")
    
    return filename