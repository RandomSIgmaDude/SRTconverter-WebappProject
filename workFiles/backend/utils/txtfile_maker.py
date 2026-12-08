import io


def txtfile_makerProcess(txt):
    # CHANGED: BUILD THE FILE IN MEMORY INSTEAD OF WRITING "SRT_file.srt" TO DISK.
    # CHANGED: TWO USERS AT THE SAME TIME WOULD OVERWRITE THE SAME DISK FILE, AND
    # CHANGED: flask's send_file CAN SEND THIS OBJECT DIRECTLY AS A DOWNLOAD
    file = io.BytesIO(txt.encode("utf-8"))

    print("File written")

    # CHANGED: RETURN THE WHOLE FILE (NOT JUST ITS NAME) SO THE USER CAN DOWNLOAD IT
    return file
